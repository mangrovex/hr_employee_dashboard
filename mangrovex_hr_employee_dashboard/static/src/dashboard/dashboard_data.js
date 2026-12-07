/** @odoo-module **/

/**
 * Data logic of the dashboard. It does not depend on Odoo: the Arquero
 * library (`aq`) is received as a parameter, so it can be tested with Node.
 */

const m2o = (value, fallback) => (value ? value[1] : fallback);

/** Flattens hr.employee records (many2one -> text) for Arquero. */
export function flattenEmployees(records) {
    return records.map((r) => {
        const created = r.create_date || "";
        return {
            id: r.id,
            name: r.name || "",
            job_title: r.job_title || "",
            department: m2o(r.department_id, "Sin departamento"),
            job: m2o(r.job_id, r.job_title || "Sin puesto"),
            company: m2o(r.company_id, "—"),
            manager: m2o(r.parent_id, ""),
            location: m2o(r.work_location_id, "Sin ubicación"),
            type: m2o(r.employee_type_id, "—"),
            has_manager: r.parent_id ? 1 : 0,
            hire_month: created.slice(0, 7),
            hire_year: Number(created.slice(0, 4)) || 0,
        };
    });
}

function lastMonths(now, count) {
    const months = [];
    for (let i = count - 1; i >= 0; i--) {
        const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
        const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
        const label = `${String(d.getUTCMonth() + 1).padStart(2, "0")}/${String(
            d.getUTCFullYear()
        ).slice(2)}`;
        months.push({ key, label });
    }
    return months;
}

function distribution(aq, table, column, limit) {
    let grouped = table
        .groupby(column)
        .rollup({ total: aq.op.count() })
        .orderby(aq.desc("total"), column);
    if (limit) {
        grouped = grouped.slice(0, limit);
    }
    const items = grouped.objects().map((o) => ({ label: o[column], total: o.total }));
    const max = items.length ? items[0].total : 0;
    const sum = items.reduce((acc, i) => acc + i.total, 0);
    return items.map((i) => ({
        ...i,
        width: max ? Math.max(4, Math.round((i.total / max) * 100)) : 0,
        pct: sum ? Math.round((i.total / sum) * 100) : 0,
    }));
}

/**
 * Builds everything the dashboard shows.
 * @param aq      Arquero library
 * @param rows    output of flattenEmployees
 * @param filters { department, company, search }
 * @param now     reference date (for tests)
 * @returns {{ table, data }} `table` is the filtered Arquero table (for export)
 */
export function buildDashboard(aq, rows, filters = {}, now = new Date()) {
    const base = aq.from(rows);
    const departments = base.numRows()
        ? base.groupby("department").count().orderby("department").array("department")
        : [];
    const companies = base.numRows()
        ? base.groupby("company").count().orderby("company").array("company")
        : [];

    let table = base;
    const { department, company } = filters;
    const search = (filters.search || "").trim().toLowerCase();
    if (department) {
        table = table.filter(aq.escape((d) => d.department === department));
    }
    if (company) {
        table = table.filter(aq.escape((d) => d.company === company));
    }
    if (search) {
        table = table.filter(
            aq.escape(
                (d) =>
                    d.name.toLowerCase().includes(search) ||
                    d.job.toLowerCase().includes(search) ||
                    d.department.toLowerCase().includes(search) ||
                    d.manager.toLowerCase().includes(search)
            )
        );
    }

    const total = table.numRows();
    const year = now.getUTCFullYear();
    const departmentsCount = total ? table.dedupe("department").numRows() : 0;
    const withManager = total ? table.rollup({ s: aq.op.sum("has_manager") }).get("s") : 0;
    const newThisYear = total ? table.filter(aq.escape((d) => d.hire_year === year)).numRows() : 0;

    const monthly = {};
    if (total) {
        table
            .groupby("hire_month")
            .rollup({ total: aq.op.count() })
            .objects()
            .forEach((o) => {
                monthly[o.hire_month] = o.total;
            });
    }
    const months = lastMonths(now, 12).map((m) => ({ ...m, total: monthly[m.key] || 0 }));
    const monthMax = Math.max(0, ...months.map((m) => m.total));
    months.forEach((m) => {
        m.height = monthMax ? Math.round((m.total / monthMax) * 100) : 0;
    });

    const sorted = total ? table.orderby("department", "name") : table;
    const data = {
        total,
        departments,
        companies,
        kpis: {
            total,
            departments: departmentsCount,
            avgPerDepartment: departmentsCount ? Math.round((total / departmentsCount) * 10) / 10 : 0,
            withManagerPct: total ? Math.round((withManager / total) * 100) : 0,
            newThisYear,
            year,
        },
        byDepartment: total ? distribution(aq, table, "department", 10) : [],
        byJob: total ? distribution(aq, table, "job", 10) : [],
        byLocation: total ? distribution(aq, table, "location", 8) : [],
        byType: total ? distribution(aq, table, "type") : [],
        byMonth: months,
        rows: total ? sorted.slice(0, 100).objects() : [],
        truncated: total > 100,
    };
    return { table: sorted, data };
}

export const CSV_COLUMNS = ["name", "job", "department", "company", "manager", "location", "type"];

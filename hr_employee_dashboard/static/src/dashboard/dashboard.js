/** @odoo-module **/

import { Component, onWillStart, proxy } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { user } from "@web/core/user";
import { useService } from "@web/core/utils/hooks";
import { buildDashboard, CSV_COLUMNS, flattenEmployees } from "./dashboard_data";

const FIELDS = [
    "name",
    "job_title",
    "department_id",
    "job_id",
    "company_id",
    "parent_id",
    "work_location_id",
    "create_date",
];

export class EmployeeDashboard extends Component {
    static template = "hr_employee_dashboard.Dashboard";

    setup() {
        this.orm = useService("orm");
        this.action = useService("action");
        this.state = proxy({
            loading: true,
            department: "",
            company: "",
            search: "",
            data: null,
        });
        // The Arquero table stays out of the reactive state (it must not be proxied).
        this.rows = [];
        this.table = null;
        onWillStart(() => this.load());
    }

    get aq() {
        return window.aq;
    }

    async load() {
        this.state.loading = true;
        const fields = [...FIELDS];
        if (await user.hasGroup("hr.group_hr_manager")) {
            fields.push("employee_type_id");
        }
        // The ORM runs as the current user: access rights and record rules apply.
        const records = await this.orm.searchRead("hr.employee", [], fields);
        this.rows = flattenEmployees(records);
        this.refresh();
        this.state.loading = false;
    }

    refresh() {
        const { department, company, search } = this.state;
        const { table, data } = buildDashboard(this.aq, this.rows, { department, company, search });
        this.table = table;
        this.state.data = data;
    }

    onSearch(ev) {
        this.state.search = ev.target.value;
        this.refresh();
    }

    onDepartment(ev) {
        this.state.department = ev.target.value;
        this.refresh();
    }

    onCompany(ev) {
        this.state.company = ev.target.value;
        this.refresh();
    }

    onFocusDepartment(label) {
        this.state.department = this.state.department === label ? "" : label;
        this.refresh();
    }

    onDepartmentKeydown(ev, label) {
        if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            this.onFocusDepartment(label);
        }
    }

    clearFilters() {
        this.state.department = "";
        this.state.company = "";
        this.state.search = "";
        this.refresh();
    }

    openEmployee(id) {
        this.action.doAction({
            type: "ir.actions.act_window",
            res_model: "hr.employee",
            res_id: id,
            views: [[false, "form"]],
            target: "current",
        });
    }

    onEmployeeKeydown(ev, id) {
        if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            this.openEmployee(id);
        }
    }

    exportCsv() {
        if (!this.table || !this.table.numRows()) {
            return;
        }
        const csv = this.table.select(...CSV_COLUMNS).toCSV();
        const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "empleados.csv";
        link.click();
        URL.revokeObjectURL(url);
    }
}

registry.category("actions").add("hr_employee_dashboard", EmployeeDashboard);

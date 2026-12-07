# -*- coding: utf-8 -*-
{
    "name": "Employee Dashboard",
    "summary": "Employee headcount dashboard computed in the browser with Arquero",
    "description": """
Employee dashboard for Human Resources.

Loads employees through the ORM (so the user's access rights and record rules
apply) and transforms them in the browser with Arquero: KPIs, distribution by
department, job, work location, type and hires per month, plus filters and CSV
export.
    """,
    "version": "20.0.1.0.0",
    "category": "Human Resources/Employees",
    "author": "Mangrovex",
    "website": "https://mangrovex.github.io",
    "license": "LGPL-3",
    "images": ["static/description/thumbnail.png"],
    "depends": ["hr"],
    "data": [
        "views/hr_employee_dashboard_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "mangrovex_hr_employee_dashboard/static/lib/arquero/arquero.min.js",
            "mangrovex_hr_employee_dashboard/static/src/dashboard/dashboard_data.js",
            "mangrovex_hr_employee_dashboard/static/src/dashboard/dashboard.js",
            "mangrovex_hr_employee_dashboard/static/src/dashboard/dashboard.xml",
            "mangrovex_hr_employee_dashboard/static/src/dashboard/dashboard.scss",
        ],
    },
    "installable": True,
    "application": False,
}

INSERT INTO employees (name, email, department, role) VALUES
('Alice', 'alice@example.com', 'Engineering', 'Developer'),
('Bob', 'bob@example.com', 'Finance', 'Analyst');

INSERT INTO software (name, vendor) VALUES
('Slack', 'Slack Technologies'),
('Salesforce', 'Salesforce Inc.');

INSERT INTO access_map (employee_id, software_id, access_level) VALUES
(1, 1, 'User'),
(1, 2, 'Admin'),
(2, 1, 'Viewer');

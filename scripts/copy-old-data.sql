INSERT INTO users (id, name, email, password, created_at, updated_at)
SELECT id, name, email, password, "createdAt", "updatedAt" FROM old.users;

INSERT INTO boards (id, created_by_user_id, title, created_at, updated_at)
SELECT id, "createdByUserId", title, "createdAt", "updatedAt" FROM old.boards;

SELECT setval(pg_get_serial_sequence('users', 'id'), (SELECT COALESCE(MAX(id), 0) + 1 FROM users), false);
SELECT setval(pg_get_serial_sequence('boards', 'id'), (SELECT COALESCE(MAX(id), 0) + 1 FROM boards), false);

-- Tasks without a board go to a new board owned by the first user.
INSERT INTO boards (created_by_user_id, title)
SELECT (SELECT MIN(id) FROM users), 'Recovered tasks'
 WHERE EXISTS (SELECT 1 FROM old.tasks t WHERE NOT EXISTS (SELECT 1 FROM old.boards b WHERE b.id = t."boardId"));

INSERT INTO tasks (id, board_id, title, description, status, created_at, updated_at)
SELECT t.id, COALESCE(b.id, (SELECT MAX(id) FROM boards)), t.title, t.description,
       t.status::text::enum_tasks_status, t."createdAt", t."updatedAt"
  FROM old.tasks t
  LEFT JOIN old.boards b ON b.id = t."boardId";

INSERT INTO comments (id, task_id, created_by_user_id, description, created_at, updated_at)
SELECT id, "taskId", "createdByUserId", description, "createdAt", "updatedAt" FROM old.comments;

INSERT INTO labels (id, title, description, created_at, updated_at)
SELECT id, title, description, "createdAt", "updatedAt" FROM old.labels;

-- The old join tables may use "taskId" or task_id, depending on what created them first.
INSERT INTO board_labels (board_id, label_id)
SELECT DISTINCT COALESCE(r->>'boardId', r->>'board_id')::int, COALESCE(r->>'labelId', r->>'label_id')::int
  FROM (SELECT to_jsonb(o) AS r FROM old.board_labels o) AS links;

INSERT INTO task_labels (task_id, label_id)
SELECT DISTINCT COALESCE(r->>'taskId', r->>'task_id')::int, COALESCE(r->>'labelId', r->>'label_id')::int
  FROM (SELECT to_jsonb(o) AS r FROM old.task_labels o) AS links;

SELECT setval(pg_get_serial_sequence('tasks', 'id'), (SELECT COALESCE(MAX(id), 0) + 1 FROM tasks), false);
SELECT setval(pg_get_serial_sequence('comments', 'id'), (SELECT COALESCE(MAX(id), 0) + 1 FROM comments), false);
SELECT setval(pg_get_serial_sequence('labels', 'id'), (SELECT COALESCE(MAX(id), 0) + 1 FROM labels), false);

SELECT 'users' AS "table", (SELECT COUNT(*) FROM old.users) AS before, (SELECT COUNT(*) FROM users) AS after
UNION ALL SELECT 'boards', (SELECT COUNT(*) FROM old.boards), (SELECT COUNT(*) FROM boards)
UNION ALL SELECT 'tasks', (SELECT COUNT(*) FROM old.tasks), (SELECT COUNT(*) FROM tasks)
UNION ALL SELECT 'comments', (SELECT COUNT(*) FROM old.comments), (SELECT COUNT(*) FROM comments)
UNION ALL SELECT 'labels', (SELECT COUNT(*) FROM old.labels), (SELECT COUNT(*) FROM labels)
UNION ALL SELECT 'board_labels', (SELECT COUNT(*) FROM old.board_labels), (SELECT COUNT(*) FROM board_labels)
UNION ALL SELECT 'task_labels', (SELECT COUNT(*) FROM old.task_labels), (SELECT COUNT(*) FROM task_labels);
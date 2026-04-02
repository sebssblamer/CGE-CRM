IF NOT EXISTS (
	SELECT name
	FROM sys.databases
	WHERE name = 'cge_db'
)
CREATE DATABASE cge_db
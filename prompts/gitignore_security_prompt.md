Read PROJECT_CONTEXT.md and existing StockFlow project structure.

Improve repository security and Git configuration.

Requirements:
- Add proper .gitignore configuration
- Prevent sensitive files from being tracked
- Ensure environment variables are protected
- Keep setup beginner-friendly

Update/create .gitignore with rules for:

- node_modules
- .env files
- build folders
- logs
- OS-generated files
- dist folders
- package lock backups
- temporary files

Ensure:
- server/.env is ignored
- client/.env is ignored
- future environment files are protected

Also generate:
- .env.example template files for frontend and backend
- comments explaining required environment variables

Do not expose any real secrets or credentials.
Keep repository safe for GitHub public usage.

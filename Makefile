FRONTEND := pnpm --dir frontend

.PHONY: install dev build lint typecheck check clean

install:
	$(FRONTEND) install

dev:
	$(FRONTEND) dev

build:
	$(FRONTEND) build

lint:
	$(FRONTEND) lint

typecheck:
	$(FRONTEND) exec tsc --noEmit

check: lint typecheck build

clean:
	rm -rf frontend/.next frontend/out

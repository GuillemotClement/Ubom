INSERT INTO "hub_role" ("name") VALUES
	('Membre'),
	('Administrateur')
ON CONFLICT ("name") DO NOTHING;
--> statement-breakpoint
INSERT INTO "hub_status" ("name") VALUES
	('En attente'),
	('Valider'),
	('Refuser')
ON CONFLICT ("name") DO NOTHING;
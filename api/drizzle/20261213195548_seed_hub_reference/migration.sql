-- Données de référence des foyers : rôles et statuts d'un membre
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

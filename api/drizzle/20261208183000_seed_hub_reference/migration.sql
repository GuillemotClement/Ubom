-- Custom SQL migration file, put your code below! --
-- Données de référence des foyers : indispensables au fonctionnement de l'appli (dev et prod).
-- "id" est GENERATED ALWAYS : on ne le fournit pas, Postgres le génère.
-- ON CONFLICT : si une valeur existe déjà (ex. base remplie à la main), on l'ignore au lieu d'échouer.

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

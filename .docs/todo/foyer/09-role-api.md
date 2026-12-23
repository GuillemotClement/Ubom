# Foyer - role-api

Aucune route ne permet de changer un rôle.

- **Issue** : [#20](https://github.com/GuillemotClement/Ubom/issues/20) · **Dépend de** : [#22](https://github.com/GuillemotClement/Ubom/issues/22), [#32](https://github.com/GuillemotClement/Ubom/issues/32) · **Feature** : [Foyer](README.md)

## Tâches

### Changer le rôle d'un membre

- [ ] Administrateur ou propriétaire seulement
- [ ] Le propriétaire garde le rôle administrateur

## Tests

- [ ] ✅ un administrateur change le rôle d'un membre
- [ ] ⚠️ simple membre → 403
- [ ] ⚠️ rôle du propriétaire → 409
- [ ] ⚠️ membre d'un autre foyer → 404
- [ ] ⚠️ membre non validé → 409
- [ ] ⚠️ rôle inconnu → 400

## Réalisé

—

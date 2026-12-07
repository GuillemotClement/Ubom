import { Controller, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtAuthGuard } from '../jwt-auth.guard.js';
import { Public } from '../metadata.js';

// De vrais décorateurs sur de fausses classes : on teste le vrai comportement de @Public()
@Controller()
class PrivateController {
  handler() {}
  @Public()
  publicHandler() {}
}

@Public()
@Controller()
class PublicController {
  handler() {}
}

function createContext(
  cls: new () => object,
  handlerName: string,
): ExecutionContext {
  return {
    getClass: () => cls,
    getHandler: () => cls.prototype[handlerName as keyof object],
  } as unknown as ExecutionContext;
}

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;
  let passportCanActivate: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    guard = new JwtAuthGuard(new Reflector()); // vrai Reflector : il lit les vraies métadonnées

    // On isole la classe parente : on ne teste pas Passport, seulement la décision du guard
    const parentPrototype = Object.getPrototypeOf(JwtAuthGuard.prototype);
    passportCanActivate = vi
      .spyOn(parentPrototype, 'canActivate')
      .mockReturnValue(true);
  });

  afterEach(() => {
    vi.restoreAllMocks(); // spyOn modifie un prototype partagé : il faut le remettre en état
  });

  it('should allow a @Public() handler without calling Passport', () => {
    const result = guard.canActivate(
      createContext(PrivateController, 'publicHandler'),
    );

    expect(result).toBe(true);
    expect(passportCanActivate).not.toHaveBeenCalled();
  });

  it('should delegate a non-public handler to Passport and return its decision', () => {
    const context = createContext(PrivateController, 'handler');
    passportCanActivate.mockReturnValue(false);

    const result = guard.canActivate(context);

    expect(result).toBe(false);
    expect(passportCanActivate).toHaveBeenCalledExactlyOnceWith(context);
  });

  it('should allow every handler of a @Public() class without calling Passport', () => {
    const result = guard.canActivate(
      createContext(PublicController, 'handler'),
    );

    expect(result).toBe(true);
    expect(passportCanActivate).not.toHaveBeenCalled();
  });
});

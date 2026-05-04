# MATCHERS PRINCIPAIS — VITEST/JEST

## IGUALDADE
.toBe(valor)           → igualdade estrita (===). Para primitivos: string, number, boolean
.toEqual(valor)        → igualdade profunda. Para objetos e arrays
.toStrictEqual(valor)  → igual ao toEqual mas verifica tipo do objeto também

## VERDADE/FALSIDADE
.toBeTruthy()          → qualquer valor truthy (não é false, null, undefined, 0, '')
.toBeFalsy()           → qualquer valor falsy
.toBeNull()            → exatamente null
.toBeUndefined()       → exatamente undefined
.toBeDefined()         → qualquer coisa que não seja undefined

## NÚMEROS
.toBeGreaterThan(n)        → maior que n
.toBeGreaterThanOrEqual(n) → maior ou igual
.toBeLessThan(n)           → menor que n
.toBeLessThanOrEqual(n)    → menor ou igual
.toBeCloseTo(n)            → para floats com arredondamento

## STRINGS
.toContain('texto')    → string contém esse trecho
.toMatch(/regex/)      → string bate com a expressão regular

## ARRAYS E OBJETOS
.toContain(item)            → array contém esse item
.toHaveLength(n)            → array ou string tem esse tamanho
.toHaveProperty('chave')    → objeto tem essa propriedade
.toHaveProperty('chave', v) → objeto tem essa propriedade com esse valor
.toMatchObject({})          → objeto contém essas propriedades (parcial)

## ERROS
.toThrow()             → lançou qualquer erro
.toThrow(Classe)       → lançou erro dessa classe
.toThrow('mensagem')   → lançou erro com essa mensagem
.toBeInstanceOf(Class) → valor é instância dessa classe

## MOCKS
.toHaveBeenCalled()              → função foi chamada ao menos uma vez
.toHaveBeenCalledTimes(n)        → função foi chamada exatamente n vezes
.toHaveBeenCalledWith(...args)   → função foi chamada com esses argumentos
.toHaveBeenLastCalledWith(...args)→ última chamada foi com esses argumentos

## PROMISES
.resolves.matcher()    → Promise resolveu, aplica matcher no resultado
.rejects.matcher()     → Promise rejeitou, aplica matcher no erro

## MODIFICADOR
.not.matcher()         → inverte qualquer matcher acima


## Os que você vai usar 80% do tempo nos Services:
> toEqual 
> toBeInstanceOf 
> toThrow
> toHaveBeenCalledWith 
> rejects.toThrow 
> toBeNull
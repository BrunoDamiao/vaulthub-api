
# HTTPIes
 - Rotas da API-V1
 - Fluxo de Autenticação: [/signup + /login + /me]
 - APENDICE: Rotas da API-V1
 

## Rotas de Demostração/healthcheck da API-V1 [/demo]: rotas publicas  
```
http :3333/api/v1/demo
```
```
http :3333/api/v1/health/live
```
```
http :3333/api/v1/health/ready
```

## Fluxo de Autenticação: [/signup + /login + /me]
Cadastrar um novo inscrito com: `name` `email` `password`
```
http POST http://localhost:3333/api/v1/auth/signup name='Bruno Silva' email='bruno@example.com' password='123456'
```

Autenticar inscrito com: `email` `password`
```
http POST http://localhost:3333/api/v1/auth/login email='bruno@example.com' password='123456'
```

Se autenticado, obter dados do inscrito:
```
TOKEN="Authorization:Bearer SEU_TOKEN_AQUI"
```
```
http :3333/api/v1/users/me "$TOKEN"
```

------------------------------------------------------------------------------
## APENDICE: Rotas da API-V1

**Perfix: /v1/auth** `rotas publicas`
http POST http://localhost:3333/api/v1/auth/signup name='Bruno Silva' email='bruno@example.com' password='123456'

http POST http://localhost:3333/api/v1/auth/login email='bruno@example.com' password='123456'

**Perfix: /api/v1/users** `rotas protegidas`
TOKEN="Authorization:Bearer SEU_TOKEN_AQUI"

**rota atalho**
http :3333/api/v1/users/me "$TOKEN"

**rota simple + token**
http GET http://localhost:3333/api/v1/users/me TOKEN

**rota verbose**
http GET http://localhost:3333/api/v1/users/me "Authorization:Bearer SEU_TOKEN_AQUI"


<br><br><br><br><br><br>
---

## Mais Referências:
/**
 * ROUTES PUBLICs - Method POST [/signup]: register user
 * +++++++++++++++++++++++++++++++++++++++++++++++++++++
 * 
 * perfix: /api/v1/auth
 * 
 * Nota: register user com [name - email - password] 
 * http POST http://localhost:3333/api/v1/auth/signup name='Bruno Silva' email='bruno@example.com' password='123456'
 * 
 * Nota: autenticate user com [email - password] 
 * http POST http://localhost:3333/api/v1/auth/login email='bruno@exemple.com' password='123456'
 * 
 * 
 * ROUTES PRIVATEs - Method GET [/me]: Profile user
 * ++++++++++++++++++++++++++++++++++++++++++++++++
 *  
 * Nota: autenticação simples;
 * http GET http://localhost:3333/me "Authorization:Bearer SEU_TOKEN_AQUI"
 *  
 * Nota: criando Variavel de Ambiente para o token:
 * TOKEN="cole_o_token_aqui" <OU> TOKEN="Authorization:Bearer SEU_TOKEN_AQUI"
 * 
 * Nota: [:3333] é um atalho do HTTPie para localhost:3333
 * http GET :3333/me "Authorization:Bearer $TOKEN" <OU> http GET :3333/me "$TOKEN"
 * 
 * Nota: [-b]: resposta limpa, sem body:
 * http -b :3333/api/v1/users/me "Authorization:Bearer SEU_TOKEN_AQUI"
 * 
 * Nota: rota SEM autenticação/token:
 * http GET :3333/api/v1/users/me 
 * 
 *
*/

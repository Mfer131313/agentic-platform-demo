# Agentic Platform por industria

Cinco consolas de Agentic Platform con la misma estructura y los mismos casos ejecutados con agentes que la demo de
Congelados de Navarra:

| Industria | Empresa ficticia | Consola |
|---|---|---|
| Maquinaria industrial | Hidromec Ebro | `consola.html?ind=maquinaria` |
| Banca y servicios financieros | Banco Cierzo | `consola.html?ind=banca` |
| Gran consumo y retail | Mercados Moncayo | `consola.html?ind=retail` |
| Cervecera y bebidas | Cervecera Bardenas | `consola.html?ind=cerveceria` |
| Despacho de abogados | Mora & Jordano | `consola.html?ind=abogados` |

Cada consola tiene las ocho escenas de la demo de referencia: resumen del turno, de palabras a workflow, alarma con
aprobación humana, reclamación de cliente, simulacro de trazabilidad, cuestionario de cliente, procedimientos con
citas y cómo encaja Agentic Platform. Los casos de cada sector y sus identificadores están en [HISTORIAS.md](HISTORIAS.md).

## Abrirla

Cada push a `main` publica la demo en GitHub Pages (`.github/workflows/pages.yml`).
El workflow genera además `agentic-consola.html`, una descarga con los recursos incrustados
para abrirla en el ordenador y configurar la conexión al modelo.

Es HTML, CSS y JavaScript sin compilación ni dependencias. Basta con servir la carpeta:

```bash
python3 -m http.server 8080 --directory .
# http://localhost:8080/            portada con las cinco industrias
# http://localhost:8080/consola.html?ind=banca#alarma
```

`?reset=1` borra el estado guardado de la industria abierta. Cada industria guarda su estado aparte en el
navegador (`agentic-ind-<industria>-v1`), así que publicar un workflow en banca no afecta a la cervecera.

## Cómo está hecha

```
index.html                       portada: selector de industria
consola.html                     la consola (marco de la demo de referencia)
HISTORIAS.md                     casos e identificadores por industria
assets/css/                      tokens y estilos de la demo de referencia, más opsmap.css e industrias.css
assets/js/
  industries/_register.js        agenticPack(id, parte): reúne las partes de cada paquete
  industries/<industria>/        meta, turno, trace, workflow, alarma, reclamacion, retirada,
                                 cuestionario, procedimientos, plataforma (solo datos)
  boot.js                        elige el paquete (?ind= o la última industria), lo publica como CN_DATA y aplica sus colores
  core.js                        núcleo de la demo de referencia (App.*), con almacenamiento por industria y traza genérica
  opsmap.js                      mapa de la operación por zonas (sustituye al plano de planta)
  scenes/*.js                    las ocho escenas, genéricas: todo el texto del sector sale de CN_DATA
```

Las escenas no contienen texto de ningún sector. Para añadir una industria se crea una carpeta en
`assets/js/industries/` con las diez partes, se añade su id a `boot.js` y a la portada, y se cargan sus ficheros en
`consola.html`.

Los conectores de negocio son de demostración. Frontera muestra respuestas preparadas, sin llamar a un modelo.
Local puede llamar a una API compatible con OpenAI/LiteLLM para redactar procedimientos, cuestionario y respuesta
a reclamación, con URL, modelo y token configurados por el usuario. Las demás acciones siguen simuladas.

## Con Prodigy detrás

El modo **Prodigy** envía las mismas consultas (procedimientos, cuestionario y respuesta a reclamación) al
orquestador de Prodigy por su API (`POST /auth/login` y `POST /chat`), así que el plan, la elección de
capacidades, el modelo y el consumo de tokens los decide Prodigy.

1. Arranca Prodigy en tu ordenador con una clave de LLM en su `.env` (`docker compose up`; la API queda en
   `http://localhost:9700`, comprobable en `http://localhost:9700/health`).
2. Sirve la consola con el proxy incluido, que reenvía `/prodigy/*` a Prodigy y evita problemas de CORS:

   ```bash
   python3 tools/serve.py --prodigy http://localhost:9700
   ```

3. Abre `http://localhost:8080/consola.html`, pulsa **Prodigy** en el selector de modelo y entra con un usuario
   de Prodigy. El token se guarda solo en el navegador; si caduca, la consola vuelve a pedir la contraseña.

Configuración mínima del `.env` de Prodigy (se crea con `cp .env.example .env`) para usar un LiteLLM local:

```
OPENAI_API_KEY=<clave de LiteLLM>
OPENAI_BASE_URL=http://host.docker.internal:4000/v1
LLM_PINNED_MODEL=gpt-5-nano
```

Problemas habituales al arrancar Prodigy:

- `refers to undefined volume # Local path…`: hay variables vacías seguidas de un comentario. Se limpian con
  `sed -i '' -E 's/^([A-Za-z_][A-Za-z0-9_]*=)[[:space:]]+#.*$/\1/' .env` (macOS).
- `SUPERADMIN_PASSWORD is unset or still the default`: hay que poner una contraseña propia (y un `AUTH_SECRET_KEY`
  aleatorio). Esa contraseña es la que se usa para entrar desde la consola.
- `llm.pinned_model=... is not a catalog key`: `LLM_PINNED_MODEL` es el nombre del modelo en el catálogo de Prodigy
  (y en LiteLLM), no el alias de la clave.

Desde el enlace publicado en claude.ai el modo Prodigy no funciona: la página no puede llamar a otros servidores.

## Gestión global de plantas (Hornalba)

`hornalba.html` es una consola con pantallas propias para una empresa ficticia de masas congeladas: red de plantas,
registro de máquinas y PLC, decisiones de mantenimiento, reclamación de cliente, simulacro de caída de una planta y
capa de agentes. Reutiliza el núcleo (`assets/js/core.js`) y vive en `assets/hornalba/`. Español e inglés.

## Supermercados con capa agéntica sobre AS400 (Valdelinde)

`valdelinde.html` es la consola de supermercados con el ERP y el almacén sobre un IBM i (AS400), para una empresa ficticia.
Añade un orquestador de agentes con tres escenarios (rotura de stock, pedido de hostelería y oferta de fin de semana),
una consola técnica simulada de cada llamada y la capa agéntica con su catálogo de servicios. Vive en `assets/valdelinde/`;
reutiliza el núcleo y las escenas de `assets/js/`. Español e inglés.

## Automoción: calidad y coste en planta (Levante Motor Valencia)

`automocion.html` es la consola de una planta ficticia de automoción en Valencia, orientada al coste y a los procesos de producción. Mantiene las ocho
escenas comunes (alarma de suciedad en pintura con visión artificial, reclamación con G8D, simulacro de campaña de servicio por lote de perfiles, cuestionario
de autoevaluación de planta, procedimientos con citas…) y añade tres escenas propias: calidad predictiva (alerta de una plataforma de datos en un robot de soldadura),
auditoría continua de autómatas (consigna de par cambiada sin orden de cambio) y coste de calidad con las palancas de robótica, fabricación aditiva, visión artificial y AGV.
Vive en `assets/automocion/` (paquete de datos en `pack/` y escenas propias en `scenes-automocion.js`) y reutiliza el núcleo. Solo en español.

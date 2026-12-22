# Casos de estudio — guía de edición

La sección de proyectos se alimenta de un solo archivo: `data/projects.ts`.
No hay que tocar componentes para cambiar textos, métricas, testimonios o imágenes.

## 1. Dónde editar

| Qué | Campo |
|---|---|
| Titular de la card | `outcome` |
| Bajada corta | `summary` |
| Beneficio de negocio | `benefit` |
| Problema | `challenge` + `challengePoints` |
| Solución | `solution` + `decisions` |
| Resultado | `result` |
| Métricas | `metrics` |
| Antes / después | `beforeAfter` |
| Alcance | `scope` |
| Stack y rol de cada tecnología | `tech` |
| Testimonio | `testimonial` (null muestra un bloque pendiente) |
| Año y plazo | `year`, `deliveryTime` |
| URL pública | `liveUrl` |

## 2. Imágenes

Cada imagen es un `ProjectImage`:

```ts
{
  src: null,
  alt: 'Descripción real de la imagen',
  label: 'Portada',
  caption: 'Texto opcional bajo la imagen',
}
```

Mientras `src` sea `null`, la web muestra un placeholder con el nombre del slot.
Cuando tengas la captura, guárdala en `public/images/work/[slug]/` y cambia `src`:

```ts
src: '/images/work/aura-tcg-store/cover.webp',
```

### Slots por proyecto

```
public/images/work/
  aura-tcg-store/
    cover.webp          1600×1000   card / preview
    hero.webp           1600×1000   imagen principal
    thumb-01.webp       1200×750
    thumb-02.webp       1200×750
    thumb-03.webp       1200×750
    gallery-01.webp     1600×1000
    gallery-02.webp     1600×1000
    gallery-03.webp      900×1600   mobile
  aura-torneos/
  proyecto-cuchaforas/
  up10/
  delomai/
```

Recomendaciones:

- WebP o AVIF, calidad 80, ideal bajo 300 KB.
- Capturas sin barra del navegador; el marco se agrega con CSS.
- Sin datos personales visibles.
- `alt` descriptivo, no “imagen del proyecto”.
- Las capturas móviles verticales (`gallery-03`, 900×1600) deben llevar
  `orientation: 'portrait'` en `ProjectImage`; así se renderizan como mockup
  móvil dentro de la galería y no como una captura landscape encajada.

## 3. Métricas

Las métricas actuales son datos de implementación (categorías, accesos, capas,
páginas). No son métricas de negocio inventadas.

Cuando tengas datos reales, reemplaza o agrega:

```ts
metrics: [
  { value: '+30%', label: 'pedidos online', note: 'Comparado con el trimestre anterior' },
]
```

Si el dato no está confirmado, no se publica. Es preferible un hecho verificable
a un porcentaje sin respaldo.

## 4. Testimonios

`testimonial: null` muestra un bloque “espacio reservado”. Para publicarlo:

```ts
testimonial: {
  quote: 'Texto exacto autorizado por el cliente.',
  author: 'Nombre',
  role: 'Cargo, empresa',
}
```

## 5. Nuevos proyectos

1. Copia un objeto de `projects` y cambia `slug` (define la URL `/work/[slug]`).
2. Ajusta `order`, `prevSlug` y `nextSlug` para mantener la navegación.
3. Agrega el slug a la cadena de navegación del proyecto anterior/siguiente.
4. Si el proyecto reemplaza un slug antiguo, agrega un redirect en `next.config.ts`.

## 6. Numeración de secciones

El índice del sitio usa esta secuencia:

```
00 Manifiesto
01 Proyectos
02 Método
03 Soluciones
04 Continuidad
05 Valor
06 Contacto
```

Si agregas una sección, actualiza `itemsMenu` en `components/Navbar.tsx` y el
número del encabezado correspondiente.

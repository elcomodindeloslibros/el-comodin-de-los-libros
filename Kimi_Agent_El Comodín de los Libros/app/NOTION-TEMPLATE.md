# Template de Base de Datos Notion para El Comodín de los Libros

Este documento describe la estructura exacta que necesitas crear en Notion para usarlo como CMS del blog.

## Crear la Base de Datos

### Paso 1: Crear una nueva página

1. Abre Notion
2. Crea una nueva página (puede ser privada)
3. Dale un nombre como "Blog - El Comodín de los Libros"

### Paso 2: Agregar la base de datos

1. Escribe `/database` y selecciona "Database - Inline"
2. Cambia la vista a "Table" (Tabla)

### Paso 3: Configurar las propiedades

Elimina las propiedades por defecto y agrega estas:

#### 1. Título
- **Tipo**: Title
- **Descripción**: Título del libro
- **Requerido**: Sí

#### 2. Autor
- **Tipo**: Rich Text
- **Descripción**: Nombre del autor del libro
- **Requerido**: Sí

#### 3. Categoría
- **Tipo**: Select
- **Descripción**: Género literario
- **Opciones**:
  - Novela Romántica
  - Ciencia Ficción
  - Informes Científicos
  - Ensayos
  - Historia
  - Psicología
  - Viajes
  - Poesía
  - Arte
  - Negocios
  - Filosofía
  - Fantasía
  - Libros de AY_Escarlata

#### 4. Imagen de portada
- **Tipo**: Files & media
- **Descripción**: Portada del libro (subir imagen o URL)
- **Requerido**: No

#### 5. Texto del resumen
- **Tipo**: Rich Text
- **Descripción**: Contenido completo del resumen/análisis
- **Requerido**: Sí

#### 6. Resumen (excerpt)
- **Tipo**: Rich Text
- **Descripción**: Breve descripción para previews (opcional)
- **Requerido**: No

#### 7. ¿Es mi libro?
- **Tipo**: Checkbox
- **Descripción**: Marcar si es un libro de AY_Escarlata
- **Default**: Unchecked

#### 8. Enlace de Amazon
- **Tipo**: URL
- **Descripción**: Link de compra (solo si es mi libro)
- **Requerido**: No

#### 9. Fecha de publicación
- **Tipo**: Date
- **Descripción**: Fecha de publicación de la entrada
- **Default**: Today
- **Requerido**: Sí

#### 10. Etiquetas
- **Tipo**: Multi-select
- **Descripción**: Tags para filtrar y buscar
- **Opciones sugeridas**:
  - Herencias Malditas
  - Mentes Rotas
  - Drama
  - Psicológico
  - Thriller
  - Clásico
  - Recomendado
  - Bestseller
  - Debut
  - Saga

#### 11. Slug
- **Tipo**: Formula
- **Descripción**: URL amigable para la entrada
- **Fórmula**:
```
replaceAll(replaceAll(lower(prop("Título")), " ", "-"), "[^a-z0-9-áéíóúñ]", "")
```

## Estructura Visual

Tu base de datos debería verse así:

```
+---------------------------------------------------------------------------------------------------------------------------+
| Título              | Autor           | Categoría    | ¿Es mi libro? | Enlace Amazon | Fecha      | Etiquetas   | Slug    |
+---------------------------------------------------------------------------------------------------------------------------+
| Brillar sin ser...  | AY_Escarlata    | Libros de... | ☑️            | amazon.com/.. | 2025-01-15 | Herencias.. | brilla..|
| Dune                | Frank Herbert   | Ciencia Fic..| ☐             |               | 2025-01-10 | Clásico,..  | dune    |
| Cien años de so...  | G. García M.    | Novela Rom.. | ☐             |               | 2025-01-05 | Realismo..  | cien-a..|
+---------------------------------------------------------------------------------------------------------------------------+
```

## Ejemplo de Entrada

### Título
```
Brillar sin ser amada
```

### Autor
```
AY_Escarlata
```

### Categoría
```
Libros de AY_Escarlata
```

### Imagen de portada
- Sube un archivo JPG/PNG de la portada
- O pega una URL de imagen

### Texto del resumen
```
Jana Blakmon nació en una familia donde el oro llegó como herencia desde el minuto cero...

[Contenido completo del resumen con saltos de línea]

## Sobre la autora

AY_Escarlata es una escritora emergente...
```

### ¿Es mi libro?
```
☑️ (Marcado)
```

### Enlace de Amazon
```
https://amazon.com/dp/EXAMPLE001
```

### Fecha de publicación
```
2025-01-15
```

### Etiquetas
```
Herencias Malditas, Drama, Psicológico
```

### Slug (automático)
```
brillar-sin-ser-amada
```

## Compartir con la Integración

### Paso 1: Obtener el ID de la base de datos

1. Abre tu base de datos en Notion
2. Mira la URL en el navegador:
   ```
   https://www.notion.so/workspace/1234567890abcdef1234567890abcdef?v=...
   ```
3. El ID es la parte larga: `1234567890abcdef1234567890abcdef`

### Paso 2: Compartir la base de datos

1. Haz clic en "Share" (arriba a la derecha)
2. Haz clic en "Add people, emails, groups or integrations"
3. Busca tu integración (la que creaste en notion.so/my-integrations)
4. Selecciónala y dale permisos de "Can edit"
5. Haz clic en "Invite"

## Plantilla para Duplicar

Puedes crear una plantilla pública para duplicar:

1. Ve a tu base de datos
2. Haz clic en "Share"
3. Activa "Share to web"
4. Activa "Allow duplicate as template"
5. Copia el enlace y compártelo

## Consejos de Uso

### Formato del contenido

- Usa saltos de línea para separar párrafos
- Puedes usar markdown básico en el texto
- Las imágenes deben subirse a la propiedad "Imagen de portada"

### Organización

- Usa vistas filtradas por categoría
- Ordena por fecha de publicación (más reciente primero)
- Usa colores para diferenciar categorías

### Buenas prácticas

1. **Slug único**: Cada entrada debe tener un título único
2. **Imágenes**: Usa imágenes de buena calidad (mínimo 600x900px)
3. **Categorías**: Sé consistente con los nombres de categorías
4. **Etiquetas**: Usa etiquetas relevantes para facilitar búsquedas
5. **Fechas**: Mantén las fechas actualizadas

## Vistas Recomendadas

Crea estas vistas para facilitar la gestión:

### 1. Todas las entradas (Default)
- Orden: Fecha de publicación (descendente)

### 2. Mis Libros
- Filtro: ¿Es mi libro? = Checked
- Orden: Fecha de publicación

### 3. Por Categoría
- Agrupado por: Categoría
- Orden: Fecha de publicación

### 4. Borradores
- Filtro: Fecha de publicación > hoy
- Orden: Fecha de publicación

## Solución de Problemas

### Las entradas no aparecen en el blog

1. Verifica que la integración tenga acceso a la base de datos
2. Confirma que el ID de la base de datos es correcto
3. Revisa los logs de Vercel para errores

### Las imágenes no cargan

1. Asegúrate de que las imágenes estén subidas a Notion
2. Verifica que las URLs de las imágenes sean accesibles
3. Las imágenes de Notion expiran, considera usar Cloudinary

### El slug no se genera correctamente

1. Revisa la fórmula del campo Slug
2. Asegúrate de que el título no tenga caracteres especiales
3. El slug se genera automáticamente del título

## Migración desde otro CMS

Si vienes de WordPress, Medium, etc.:

1. Exporta tus entradas a CSV
2. Importa el CSV a Notion
3. Mapea las columnas a las propiedades correctas
4. Revisa y ajusta manualmente

---

**¡Tu CMS en Notion está listo!** 📝✨

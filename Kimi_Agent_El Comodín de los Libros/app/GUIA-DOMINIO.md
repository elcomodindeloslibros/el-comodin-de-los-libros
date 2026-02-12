# Guía de Configuración de Dominio Personalizado en Vercel

Esta guía te explica paso a paso cómo configurar tu dominio personalizado para "El Comodín de los Libros" en Vercel.

## Opciones de Dominio

Tienes varias opciones para tu dominio:

1. **Dominio principal**: `elcomomindeloslibros.com`
2. **Subdominio**: `blog.tudominio.com`
3. **Subdominio de autor**: `ayescarlata.tudominio.com`

## Opción 1: Comprar Dominio Directamente en Vercel (Más Fácil)

### Paso 1: Acceder a la configuración de dominios

1. Ve a tu [Dashboard de Vercel](https://vercel.com/dashboard)
2. Selecciona tu proyecto "el-comodin-de-los-libros"
3. Ve a la pestaña **"Settings"** (Configuración)
4. En el menú lateral, selecciona **"Domains"** (Dominios)

### Paso 2: Comprar el dominio

1. Haz clic en el botón **"Add"** o **"Buy Domain"**
2. Escribe el dominio que quieres comprar:
   - `elcomomindeloslibros.com`
   - O el que prefieras
3. Haz clic en **"Search"**
4. Si está disponible, verás el precio anual
5. Haz clic en **"Buy"** y completa el pago

### Paso 3: Configuración automática

Vercel configurará automáticamente:
- ✅ Registros DNS
- ✅ Certificado SSL (HTTPS)
- ✅ Redirecciones

Tu blog estará disponible en minutos.

---

## Opción 2: Usar un Dominio Comprado en Otro Proveedor

Si ya tienes un dominio en GoDaddy, Namecheap, Cloudflare, etc.

### Paso 1: Agregar el dominio en Vercel

1. Ve a tu proyecto en Vercel
2. **Settings** > **Domains**
3. Escribe tu dominio:
   - Dominio raíz: `tudominio.com`
   - Subdominio: `blog.tudominio.com`
4. Haz clic en **"Add"**

### Paso 2: Configurar registros DNS

Vercel te mostrará qué registros DNS necesitas configurar:

#### Para Dominio Raíz (ej: tudominio.com):

```
Tipo: A
Nombre: @ (o dejar en blanco)
Valor: 76.76.21.21
TTL: Automático (o 600)
```

#### Para Subdominio (ej: blog.tudominio.com):

```
Tipo: CNAME
Nombre: blog
Valor: cname.vercel-dns.com
TTL: Automático (o 600)
```

#### Para WWW (opcional pero recomendado):

```
Tipo: CNAME
Nombre: www
Valor: cname.vercel-dns.com
TTL: Automático (o 600)
```

### Paso 3: Configurar en tu proveedor de dominio

#### GoDaddy:

1. Inicia sesión en [GoDaddy](https://godaddy.com)
2. Ve a "My Products" > "DNS"
3. Selecciona tu dominio
4. Ve a "Manage DNS"
5. Haz clic en "Add" para agregar nuevos registros
6. Agrega los registros que Vercel te indicó
7. Guarda los cambios

#### Namecheap:

1. Inicia sesión en [Namecheap](https://namecheap.com)
2. Ve a "Domain List"
3. Haz clic en "Manage" junto a tu dominio
4. Ve a la pestaña "Advanced DNS"
5. En "Host Records", agrega los registros
6. Guarda los cambios

#### Cloudflare (Recomendado):

1. Inicia sesión en [Cloudflare](https://cloudflare.com)
2. Selecciona tu dominio
3. Ve a la pestaña "DNS" > "Records"
4. Haz clic en "Add record"
5. Agrega el registro CNAME:
   - Type: CNAME
   - Name: blog (o @ para raíz)
   - Target: cname.vercel-dns.com
   - TTL: Auto
   - Proxy status: DNS only (nube gris)
6. Guarda

### Paso 4: Verificar en Vercel

1. Vuelve a Vercel
2. Espera a que el estado cambie a **"Valid"**
3. Esto puede tomar desde minutos hasta 48 horas (propagación DNS)

---

## Opción 3: Configuración Avanzada con Cloudflare (Recomendado)

Cloudflare ofrece mejor rendimiento y seguridad.

### Paso 1: Agregar dominio a Cloudflare

1. Crea cuenta en [Cloudflare](https://cloudflare.com)
2. Haz clic en "Add a Site"
3. Escribe tu dominio
4. Selecciona el plan (Free está bien)
5. Cloudflare escaneará tus registros DNS existentes

### Paso 2: Configurar registros DNS

1. Ve a "DNS" > "Records"
2. Elimina registros A existentes para el subdominio
3. Agrega nuevo registro CNAME:
   ```
   Type: CNAME
   Name: blog
   Target: cname.vercel-dns.com
   TTL: Auto
   Proxy status: DNS only (nube gris)
   ```

### Paso 3: Cambiar nameservers

1. Cloudflare te dará dos nameservers
2. Ve a tu registrador de dominio (donde compraste el dominio)
3. Cambia los nameservers a los de Cloudflare
4. Espera la propagación (puede tomar hasta 24 horas)

### Paso 4: Configurar SSL/TLS

1. En Cloudflare, ve a "SSL/TLS"
2. Selecciona modo **"Full (strict)"**
3. Activa "Always Use HTTPS"

### Paso 5: Agregar en Vercel

1. Ve a tu proyecto en Vercel
2. **Settings** > **Domains**
3. Agrega `blog.tudominio.com`
4. Espera validación

---

## Configuración de Redirecciones

### Redirigir WWW a no-WWW (o viceversa)

En Vercel, ve a **Settings** > **Domains**:

1. Agrega ambas versiones:
   - `elcomomindeloslibros.com`
   - `www.elcomomindeloslibros.com`
2. Selecciona cuál será la principal
3. Vercel redirigirá automáticamente la otra

### Redirigir HTTP a HTTPS

Vercel hace esto automáticamente. No necesitas configurar nada.

---

## Solución de Problemas

### "Invalid Configuration"

**Causa**: Los registros DNS no están configurados correctamente

**Solución**:
1. Verifica que los registros DNS sean exactos
2. Asegúrate de que no haya registros conflictivos
3. Espera la propagación DNS (hasta 48 horas)

### "DNS_PROBE_FINISHED_NXDOMAIN"

**Causa**: El dominio no está configurado correctamente

**Solución**:
1. Verifica los nameservers
2. Asegúrate de que los registros DNS estén guardados
3. Usa `dig` o `nslookup` para verificar:
   ```bash
   dig blog.tudominio.com
   ```

### SSL Certificate Error

**Causa**: El certificado SSL no se ha generado

**Solución**:
1. Espera unos minutos después de la validación
2. Vercel genera certificados automáticamente
3. Si persiste, elimina y vuelve a agregar el dominio

### El dominio no carga

**Pasos de diagnóstico**:

1. Verifica el estado en Vercel:
   - Ve a Settings > Domains
   - Debe decir "Valid"

2. Verifica DNS:
   ```bash
   nslookup blog.tudominio.com
   ```
   Debe mostrar la IP de Vercel

3. Limpia caché DNS:
   ```bash
   # Windows
   ipconfig /flushdns
   
   # Mac
   sudo killall -HUP mDNSResponder
   ```

4. Prueba en modo incógnito

---

## Verificación Final

Después de configurar, verifica:

1. ✅ El dominio carga correctamente
2. ✅ El certificado SSL es válido (HTTPS)
3. ✅ Las redirecciones funcionan
4. ✅ El sitio es accesible desde diferentes dispositivos/redes

---

## Comandos Útiles

```bash
# Verificar DNS
dig +short blog.tudominio.com

# Verificar propagación DNS global
nslookup blog.tudominio.com 8.8.8.8

# Verificar certificado SSL
openssl s_client -connect blog.tudominio.com:443 -servername blog.tudominio.com

# Verificar headers HTTP
curl -I https://blog.tudominio.com
```

---

## Recursos Adicionales

- [Documentación de Vercel sobre Dominios](https://vercel.com/docs/concepts/projects/custom-domains)
- [Guía de DNS de Cloudflare](https://developers.cloudflare.com/dns/)
- [Herramienta de propagación DNS](https://www.whatsmydns.net/)

---

## Soporte

Si tienes problemas:

1. Revisa la [documentación de Vercel](https://vercel.com/docs)
2. Contacta soporte de Vercel: support@vercel.com
3. Consulta la comunidad: [Vercel Community](https://github.com/vercel/vercel/discussions)

---

**¡Tu blog literario está listo para el mundo!** 🚀📚

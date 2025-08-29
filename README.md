# Ejercicio - Laravel + React

## Ejecutar aplicación

1. Tener `php`, `composer`, `sqlite` y los drivers de `sqlite` para `php` (en mi caso, dentro de Arch Linux, los instalé con `sudo pacman -S php php-sqlite`) disponibles en el ambiente de ejecución. Las versiones usada para el desarrollo fueron `php 8.4.12` y `composer 2.8.11`.
2. Activar las extensiones `iconv`, `intl` y `pdo_sqlite` en la configuración de PHP (en mi caso, editar `/etc/php/php.ini` y descomentar las líneas con dichas extensiones).
3. Tener `npm` y `node` disponible en el ambiente. Las versiones usadas para el desarrollo fueron `node v22.14.0` y `npm 11.3.0`.
4. Desde la raíz del proyecto, ejecutar `composer i` y `npm i` para instalar todas las dependencias de `php` y `javascript`.
5. Ejecutar `php artisan migrate` para crear las tablas de la base de datos.
6. Ejecutar `php artisan db:seed` para crear datos de prueba en la base de datos.
7. Ejecutar `composer run dev` para ejecutar el servidor de desarrollo. La página web estará disponible en `http://localhost:8080` y podrá ser accedida desde un navegador web.

## Decisiones técnicas

- React
    - Es la librería de frontend con la que más experiencia tengo. La conozco mejor que Vue.
- Inertia (incluido en plantilla React de Laravel)
    - Es la mejor forma de integrar una librería de frontend con Laravel.
    - Permite pasar información entre el frontend y el backend fácil e intuitivamente.
- Shadcn/Sonner (librería de componentes)
    - Utiliza librerías de componentes headless para añadir el código de componentes headfull dentro de la aplicación, no como una dependencia. Esto permite una mayor customización sin la necesidad de depender de las limitaciones de un framework de componentes, a la vez que ofrece las ventajas de seguir buenas prácticas y delega la parte más compleja del comportamiento de los componentes a librerías externas.
- Tailwind CSS (incluido en plantilla React de Laravel)
    - Permite crear CSS co-localizado respecto a los componentes en los que influye (El CSS y el componente están en el mismo archivo, el uno junto al otro).
    - Permite un rápido desarrollo de estilos para componentes.
- Programar en inglés
    - Simplifica la escritura de nombres (por ejemplo, `anios` se convierte en `years`). Además, es el estándar, internacionalmente.
    - La UI puede hacerse en Español sin ningún problema.

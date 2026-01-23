export class User {
    //Identificador único del usuario
  id: number;
    //Nombre completo del usuario
  name: string;
    //Correo electrónico (se usará como username para el login)
  email: string;
    //Contraseña encriptada
  password: string;
    //Fecha en la que se registró el usuario
  createdAt: Date;
}

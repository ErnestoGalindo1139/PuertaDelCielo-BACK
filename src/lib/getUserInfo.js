export const getUserInfo = (user) => {
  return {
    username: user.username,
    id: user.id,
    id_Rol: user.id_Rol,
    permisos: user.permisos || [],
    nb_Nombre: user.nb_Nombre,
    nb_ApellidoPaterno: user.nb_ApellidoPaterno,
    nb_ApellidoMaterno: user.nb_ApellidoMaterno,
    nb_Usuario: user.nb_Usuario,
  };
};

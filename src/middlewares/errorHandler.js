const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Erreurs Prisma
  if (err.code === 'P2002') {
    return res.status(409).json({ message: "Contrainte unique violée, cette valeur existe déjà" });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({ message: "Enregistrement non trouvé" });
  }

  // Erreur custom avec statusCode personnalisé
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";

  res.status(status).json({ message });
};

export default errorHandler;
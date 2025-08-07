const express = require('express');
const cors = require('cors');
const sequelize = require('./database');

const Eleve = require('./models/eleve');
const Classe = require('./models/classe');
const Professeur = require('./models/professeur');
const Matiere = require('./models/matiere');
const Note = require('./models/note');
// Initialisation de l'application Express
const app = express();
app.use(cors());
app.use(express.json());

// Relations
Classe.belongsTo(Professeur, { as: 'profPrincipal' });
Professeur.hasMany(Classe, { foreignKey: 'profPrincipalId' });

Eleve.belongsTo(Classe);
Classe.hasMany(Eleve);

Note.belongsTo(Eleve);
Note.belongsTo(Matiere);
Eleve.hasMany(Note);
Matiere.hasMany(Note);


Matiere.belongsToMany(Professeur, { through: 'MatiereProfesseur' });
Professeur.belongsToMany(Matiere, { through: 'MatiereProfesseur' });
// Données initiales 
async function seedData() {
  const nbEleves = await Eleve.count();
  if (nbEleves > 0) {
    console.log('Données déjà présentes, insertion ignorée');
    return;
  }
// Création des classes
  const classes = await Classe.bulkCreate([
    { nom: 'Sixième' },
    { nom: 'Cinquième' },
    { nom: 'Quatrième' },
    { nom: 'Troisième' }
  ]);

  const profs = await Professeur.bulkCreate([
    { nom: 'Dupont', prenom: 'Alice', genre: 'F' },
    { nom: 'Martin', prenom: 'Jean', genre: 'M' },
    { nom: 'Leroy', prenom: 'Sophie', genre: 'F' },
    { nom: 'Bernard', prenom: 'Paul', genre: 'M' },
    { nom: 'Moreau', prenom: 'Claire', genre: 'F' },
    { nom: 'Dubois', prenom: 'Luc', genre: 'M' }
  ]); // Création des matières et association avec les professeurs
  
// Création des matières
  const matieres = await Matiere.bulkCreate([
    { nom: 'Mathématiques' },
    { nom: 'Français' },
    { nom: 'Physique' },
    { nom: 'Histoire' },
    { nom: 'Géographie' },
    { nom: 'Sciences' },
    { nom: 'Arts Plastiques' }, 
    { nom: 'Musique' }
  ]);// Association des matières avec les professeurs
  await matieres[0].addProfesseurs([profs[0]]); 
  await matieres[1].addProfesseurs([profs[1]]); 
  await matieres[2].addProfesseurs([profs[0], profs[2]]); 
  // on est en Ile-de-France, donc on a des profs de maths tres versatiles (et une penurie aussi)
  await matieres[3].addProfesseurs([profs[1]]); 
  await matieres[4].addProfesseurs([profs[1]]); 
    await matieres[5].addProfesseurs([profs[3]]); 
     await matieres[6].addProfesseurs([profs[4]]); 
      await matieres[7].addProfesseurs([profs[5]]); 
// Création des élèves et association avec les classes
  const eleves = await Eleve.bulkCreate([
    { nom: 'Durand', prenom: 'Claire', genre: 'F', classeId: classes[0].id },
    { nom: 'Petit', prenom: 'Lucas', genre: 'M', classeId: classes[1].id }
  ]);
// Création des notes
  await Note.bulkCreate([
    { valeur: 15, EleveId: eleves[0].id, MatiereId: matieres[0].id },
    { valeur: 17, EleveId: eleves[0].id, MatiereId: matieres[1].id },
    { valeur: 12, EleveId: eleves[1].id, MatiereId: matieres[0].id }
  ]);

  console.log('Données initiales insérées');
}

// Synchronisation de la base de données et démarrage du serveur
sequelize.sync().then(async () => {
  console.log('Base synchronisée');

  await seedData(); 

// Routes
  app.get('/eleves', async (req, res) => {
    try {
      const eleves = await Eleve.findAll({ include: Classe });
      res.json(eleves);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Erreur serveur' });
    }
  });

  app.get('/classes', async (req, res) => {
    try {
      const classes = await Classe.findAll();
      res.json(classes);
    } catch (error) {
      console.error('Erreur /classes :', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  });

  app.post('/eleves', async (req, res) => {
    try {
      const eleve = await Eleve.create(req.body);
      res.status(201).json(eleve);
    } catch (error) {
      console.error('Erreur POST /eleves :', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  });

  app.delete('/eleves/:id', async (req, res) => {
    try {
      const id = req.params.id;
      const deleted = await Eleve.destroy({ where: { id } });

      if (deleted) {
        res.status(204).send();
      } else {
        res.status(404).json({ message: 'Élève non trouvé' });
      }
    } catch (error) {
      console.error('Erreur DELETE /eleves/:id :', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  });
app.get('/notes', async (req, res) => {
  try {
    const { EleveId } = req.query;
    if (!EleveId) {
      return res.status(400).json({ message: 'Paramètre EleveId manquant' });
    }

    const notes = await Note.findAll({
  where: { EleveId: req.query.EleveId },
  include: [Matiere]
    });

    res.json(notes);
  } catch (error) {
    console.error('Erreur GET /notes :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});
app.put('/eleves/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const [updated] = await Eleve.update(req.body, { where: { id } });

    if (updated) {
      const eleve = await Eleve.findByPk(id);
      res.json(eleve);
    } else {
      res.status(404).json({ message: 'Élève non trouvé' });
    }
  } catch (error) {
    console.error('Erreur PUT /eleves/:id :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});
app.get('/matieres', async (req, res) => {
  try {
    const matieres = await Matiere.findAll();
    res.json(matieres);
  } catch (err) {
    console.error('Erreur GET /matieres :', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});


app.post('/notes', async (req, res) => {
  try {
    const { valeur, EleveId, MatiereId } = req.body;
    const note = await Note.create({ valeur, EleveId, MatiereId });
    res.status(201).json(note);
  } catch (error) {
    console.error('Erreur POST /notes :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

app.put('/notes/:id', async (req, res) => {
  try {
    const updated = await Note.update(req.body, { where: { id: req.params.id } });
    if (updated[0] === 0) return res.status(404).json({ message: 'Note non trouvée' });
    res.json({ message: 'Note mise à jour' });

  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});


app.delete('/notes/:id', async (req, res) => {
  try {
    const deleted = await Note.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Note non trouvée' });
    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.get('/matieres/profs', async (req, res) => {
  try {
    const matieres = await Matiere.findAll({
      include: [{ model: Professeur, through: { attributes: [] } }]

    });
    res.json(matieres);
  } catch (error) {
    console.error('Erreur /matieres/profs :', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Lancement du serveur
  app.listen(3000, () => console.log(' API sur http://localhost:3000'));
});

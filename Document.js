/**
 * Je déclare ma classe Document.
 * Je commence par le mot-clé class suivi du nom de ma classe Document.
 * Le nom de la classe doit obligatoirement commencer par une lettre MAJISCULE
 * 
 */


class Document {
    // Je déclare le constructeur de la calsse Document
    constructor(titre , nombrePage, auteur){
        // Je déclare les propriétés dans le constructeur.
        this.titre = titre;
        this.nombrepage = nombrePage;
        this.auteur = auteur;

    }

    // Je déclare les méthodes
    description() {
            console.log(" Le titre du document est ", this.titre);
            console.log("L'auteur est ", this.auteur);
            console.log("Le nombre de pages est ", this.nombrepage);
    }

    /**
     * ===================
     * Mes méthodes GETTER. 
     * ====================
     * @returns 
     */

    // Je récupère le titre du document
    getTitre() {
        console.log("Le titre est : ", this.titre);
        // Je renvoie le titre du document
        return this.titre;
    }

    // Je récupère l'auteur du document
    getAuteur() {
        // Je retourne le nom de l'auteur
        return this.auteur;
    }

    getNombrePage(){
        // Je retourne le nombre total des pages
        return this.nombrepage;
    }

    /**
     * ================
     * Mes méthodes SETTER
     * ================
     * Les méthodes setters servent à modifier une information. Il s'agit des informations qui sont contenues dans les propriétés.
     * Exemple : j'utilise un setter pour modifier le titre du document
     */
    // La méthode setTitre(nouveauTitre) permet de modifier le titre  
    setTitre(nouveauTitre) {
        console.log("Titre avant modification : ", this.titre);
        this.titre = nouveauTitre;

        console.log("Titre après modification : ", this.titre);
    }
    // Créer une méthode pour modifier l'auteur
    // setAuteur(nouvelAuteur) prend un paramètre nouvelAuteur
    setAuteur(nouvelAuteur) {
        console.log("Auteur avant modification : ", this.auteur);
        this.auteur = nouvelAuteur;
        console.log("Auteur après mondification : ", this.auteur);
    }



}

// Je crée plusieurs instances de l'objet Document
// document1 est une instance (exemplaire) de la classe Document. son titre est Introduction au HTML 5. Il a 234 pages. Son auteur est Nourdine COMBO.
let document1 = new Document("Introduction au HTML 5", 234, "Nourdine COMBO");

let documentCss = new Document("Aprendre le CSS", 67, "Mohamed OIFIKIDINE");

let documentJavascript = new Document("Mon premier JavaScript", 187, "Abou Ali");

document1.description();
documentCss.description();
documentCss.getTitre();

let titreDocumentCss = documentCss.getTitre();
console.log(" titreDocumentCss: ", titreDocumentCss);

let auteurDocumentCss = documentCss.getAuteur();
console.log("auteurDocumentCss : ", auteurDocumentCss);

let nombrePageDocumentCss = documentCss.getNombrePage();
console.log("nombrePageDocumentCss : ", nombrePageDocumentCss);

// Je fais appel à mon objet document1. Je modifie le titre du document1.
document1.setTitre("Apprendre HTML 5");

// Je fais appel à mon objet document1. J'utilise la méthode setAuteur("Papa Wemba") pour mettre à jour l'auteur.
document1.setAuteur(" Papa Wemba");
//
/**
 * ==============
 * Extension de la classe Document
 * ==============
 * Il s'agit de créer des classes "enfant" issues de la classe "mère" 
 * La classe Document est la classe "mère".
 * Pour créer la classe "enfant", j'utilise deux mots-clés : class et extends
 */
class Livret extends Document {
    // le constructeur de la classe Livret
    constructor(titre, nombrePage, auteur, maisonEdition) {
        // Propriétés héritées de la classe "mère" à savoir la classe Document. J'utilise la fonction super() pour indiquer les propriétés issues de la classe supérieure (mère)
        super(titre, nombrePage, auteur);

        // Propriétés spécifiques à la classe Livret (enfant)
        this.maisonEdition = maisonEdition;
    }

    convertirPdf(){
        console.log("**** Je convertis le livret en PDF.");
    }
}

// Je crée un objet de la classe Livret
let livret = new Livret("Le petit prince",5, "Antoine de Saint-exupéry", "Edition des Archipels");

livret.getAuteur();
livret.convertirPdf();



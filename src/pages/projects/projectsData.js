import redGirlWithGlasses from "../../assets/project_page_images/redGirlWithGlasses.jpg";
import girlPullingUpHerPants from "../../assets/project_page_images/GirlPullingUpHerPantsCoolWalk.jpg";
import monsterRoofTopReading from "../../assets/project_page_images/monsterRoofTopReading.png";
import creepyGirlFallingWell from "../../assets/project_page_images/creepy_girl_falling_well.png";
import monsterReadingOnDesk from "../../assets/project_page_images/creepyAndCuteMonsterReadingOnDesk.png";
import marvelPlaceholder from "../../assets/project_page_images/marvel_character_defauls_placeholder.jpg";
import girlOnStairs from "../../assets/project_page_images/girlOnStairsWithcreepyEyes.png";

export const CONTACT = {
  name: "Saray Alexandra Martinez",
  summary:
    "Adaptable and fast-learning student experienced in bilingual environments, " +
    "with a passion for language learning, art, and psychological thrillers.",
  email: "sarayalexandra.martinez@gmail.com",
  phone: { href: "tel:4432135785", label: "443 213 5785" },
  github: { href: "https://github.com/Saristeidyn", label: "Saristeidyn" },
  linkedin: { href: "https://www.linkedin.com/in/saray-martinez-sam", label: "saray-martinez-sam" },
  image: girlOnStairs,
};

// Placeholder text shown in each project's pop-up until real descriptions are written.
const PLACEHOLDER_DESCRIPTION = CONTACT.summary;

/**
 * Every project card on the Projects page.
 *
 * group: where the card sits in the layout
 *   "featured-top"    -> large card, top of the middle column
 *   "featured-bottom" -> two cards side by side under it
 *   "side"            -> stacked cards in the right-hand column
 * grow:  relative height inside the right-hand column
 * tiled: repeat the image instead of stretching it to cover the card
 */
export const PROJECTS = [
  {
    id: "website1",
    tech: "Html. CSS",
    name: "Toon Cafe",
    url: "https://dev-dungeon-run.github.io/cartoonCafe/",
    image: redGirlWithGlasses,
    tiled: true,
    group: "featured-top",
    modalTitle: "Website1",
    description: PLACEHOLDER_DESCRIPTION,
  },
  {
    id: "website2",
    tech: "Unity",
    name: "Flappy Bird knock Off",
    url: "https://dev-dungeon-run.github.io/flappyBird_web/",
    image: girlPullingUpHerPants,
    group: "featured-bottom",
    modalTitle: "Website2",
    description: PLACEHOLDER_DESCRIPTION,
  },
  {
    id: "website3",
    tech: "Website3",
    name: "name of the project",
    url: "https://your-project-link.com",
    image: monsterRoofTopReading,
    group: "featured-bottom",
    modalTitle: "Website3",
    description: PLACEHOLDER_DESCRIPTION,
  },
  {
    id: "website4",
    tech: "Website2",
    name: "name of the project",
    url: "https://your-project-link.com",
    image: creepyGirlFallingWell,
    group: "side",
    grow: 3,
    modalTitle: "Website4",
    description: PLACEHOLDER_DESCRIPTION,
  },
  {
    id: "website5",
    tech: "Website2",
    name: "name of the project",
    url: "https://your-project-link.com",
    image: monsterReadingOnDesk,
    group: "side",
    grow: 2,
    modalTitle: "Website5",
    description: PLACEHOLDER_DESCRIPTION,
  },
  {
    id: "website6",
    tech: "Website2",
    name: "name of the project",
    url: "https://your-project-link.com",
    image: marvelPlaceholder,
    group: "side",
    grow: 2,
    modalTitle: "Website6",
    description: PLACEHOLDER_DESCRIPTION,
  },
];

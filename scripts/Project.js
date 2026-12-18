import projects from "./projects.json" with { type: "json" };

export class ProjectCard {
  constructor(data, templateEl, { onMoreDetails } = {}) {
    this.data = data;
    this.templateEl = templateEl;
    this.onMoreDetails = onMoreDetails;

    this.element = null;
    this.elements = {};
  }

  render() {
    const fragment = this.templateEl.content.cloneNode(true);

    // Grab the rendered element before appending the fragment
    const cardEl = fragment.querySelector(".project");

    this.elements = {
      card: cardEl,
      img: fragment.querySelector(".project__image"),
      title: fragment.querySelector(".project__title"),
      type: fragment.querySelector(".project__type"),
      tags: fragment.querySelector(".project__tags"),
      desc: fragment.querySelector(".project__desc"),
      link: fragment.querySelector(".project__link"),
      more: fragment.querySelector(".project__more"),
    };

    this.#populate();
    this.#bindEvents();

    this.element = cardEl;
    return fragment;
  }

  #populate() {
    const { img, title, type, tags, desc, link } = this.elements;

    if (img) {
      img.src = `./assets/projects/${this.data.img}`;
      img.alt = this.data.alt ?? this.data.name ?? "";
    }
    if (title) title.textContent = this.data.name;
    if (type) type.textContent = `✦ ${this.data.type}`;
    if (desc) desc.textContent = this.data.desc;
    if (link) link.href = this.data.link;

    if (tags && Array.isArray(this.data.tags)) {
      tags.replaceChildren();
      for (const tag of this.data.tags) {
        const li = document.createElement("li");
        li.className = "project__tag";
        li.textContent = tag;
        tags.append(li);
      }
    }
  }

  #bindEvents() {
    const { more } = this.elements;

    if (more) {
      more.addEventListener("click", () => {
        this.onMoreDetails?.(this.data, this.element);
      });
    }
  }
}

export class ProjectsSection {
  constructor(listSelector, templateSelector, { onMoreDetails } = {}) {
    this.listEl = document.querySelector(listSelector);
    this.templateEl = document.querySelector(templateSelector);
    this.onMoreDetails = onMoreDetails;
    this.cards = [];
  }

  render(items) {
    if (!this.listEl || !this.templateEl) return;

    this.cards = [];
    const batch = document.createDocumentFragment();

    for (const item of items) {
      const card = new ProjectCard(item, this.templateEl, {
        onMoreDetails: this.onMoreDetails,
      });
      batch.append(card.render());
      this.cards.push(card);
    }

    this.listEl.replaceChildren(batch);
  }
}

const section = new ProjectsSection(".projects__list", ".project__template", {
  onMoreDetails: (project) => {
    // Open modal, drawer, or details view for `project`
    console.log("Details requested for:", project.name);
  },
});

section.render(projects);
import projects from './projects.json' with { type: 'json' };

for (let project of projects) {
  const projectList = document.querySelector(".projects__list");
  const template = document.querySelector(".project__template").content.cloneNode(true);

  const img = template.querySelector(".project__image");
  const title = template.querySelector(".project__title");
  const desc = template.querySelector(".project__desc");
  const type = template.querySelector(".project__type");
  const tags = template.querySelector(".project__tags");
  const link = template.querySelector(".project__link");
  const more = template.querySelector(".project__more");

  img.src = "./assets/projects/" + project.img;
  title.textContent = project.name;
  type.textContent = "✦ " + project.type;
  desc.textContent = project.desc;
  link.href = project.link;

  for (let tag of project.tags) {
    const newTag = document.createElement('li');

    newTag.classList.add("project__tag");
    newTag.textContent = tag;
    
    tags.append(newTag);
  }

  projectList.append(template);
}
const searchInput = document.querySelector('#search');
const searchBtn = document.querySelector('#search-btn');
const profileContainer = document.querySelector('#profile-container');
const profileAvator = document.querySelector('#avator');
const profileName = document.querySelector('#name');
const profileUsername = document.querySelector('#username');
const profileBio = document.querySelector('#bio');
const locationSpan = document.querySelector('#location');
const joinedDateSpan = document.querySelector('#joined-date');
const profileLink = document.querySelector('#profile-link');
const followers = document.querySelector('#followers');
const following = document.querySelector('#following');
const repositery = document.querySelector('#repos');
const companySpan = document.querySelector('#company');
const blogSpan = document.querySelector('#blog');
const twitterSpan = document.querySelector('#twitter');
const companyContainer = document.querySelector('#company-container');
const blogContainer = document.querySelector('#blog-container');
const twitterContainer = document.querySelector('#twitter-container');
const repoContainer = document.querySelector('#repos-container');
const errorContainer = document.querySelector('#error-container');

// searchInput.value = "minhajulmukthar";
// searchUser();

searchBtn.addEventListener("click", searchUser);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchUser();
});

async function searchUser() {
  const username = searchInput.value.trim();

  if (!username) return alert('Plaese enter the usernam.');

  try {
    profileContainer.classList.add('hidden');
    errorContainer.classList.add('hidden');
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) throw new Error("User not found.");
    const userData = await response.json();
    console.log("USER'S DATA : ", userData);

    displayUserData((userData));
    console.log(userData.repos_url);

    fetchRepositories(userData.repos_url);
  } catch (error) {
    showError();
  }
}


async function fetchRepositories(repourl) {
  repoContainer.innerHTML = `<div class="loading-repos">Loading repositories...</div>`;

  try {
    const response = await fetch(repourl);
    const repos = await response.json();
    displayRepos(repos);

  } catch (error) {
    reposContainer.innerHTML = `<div class="no-repos">${error.message}</div>`;

  }
}

function displayRepos(repos) {
  if (repos.length === 0) {
    repoContainer.innerHTML = '<div class="no-repos">No repositories found</div>';
    return;
  }

  repoContainer.innerHTML = "";

  repos.forEach((repo) => {
    const repoCard = document.createElement("div");
    repoCard.className = "repo-card";

    const updatedAt = formatDate(repo.updated_at);

    repoCard.innerHTML = `
      <a href="${repo.html_url}" target="_blank" class="repo-name">
        <i class="fas fa-code-branch"></i> ${repo.name}
      </a>
      <p class="repo-description">${repo.description || "No description available"}</p>
      <div class="repo-meta">
        ${repo.language
        ? `
          <div class="repo-meta-item">
            <i class="fas fa-circle"></i> ${repo.language}
          </div>
        `
        : ""
      }
        <div class="repo-meta-item">
          <i class="fas fa-star"></i> ${repo.stargazers_count}
        </div>
        <div class="repo-meta-item">
          <i class="fas fa-code-fork"></i> ${repo.forks_count}
        </div>
        <div class="repo-meta-item">
          <i class="fas fa-history"></i> ${updatedAt}
        </div>
      </div>
    `;

    repoContainer.appendChild(repoCard);
    repoContainer.classList.remove('hidden')
  });
}


function showError() {
  errorContainer.classList.remove('hidden');
  profileContainer.classList.add('hidden');
}

function displayUserData(userData) {
  profileAvator.src = userData.avator_url;
  profileName.textContent = userData.name || userData.login;
  profileUsername.textContent = `@${userData.login}`;
  profileBio.textContent = userData.bio || "Not bio availbale";

  locationSpan.textContent = userData.location || 'Not Specified';
  joinedDateSpan.textContent = formatDate(userData.created_at);

  profileLink.href = userData.html_url;
  followers.textContent = userData.followers;
  following.textContent = userData.following;
  repositery.textContent = userData.public_repos;

  if (userData.company) companySpan.textContent = userData.company;
  else companySpan.textContent = "Not specified";

  if (userData.blog) {
    blogSpan.textContent = userData.blog;
    blogSpan.href = userData.blog.startsWith("http") ? userData.blog : `https://${userData.blog}`;
  } else {
    blogSpan.textContent = "No website";
    blogSpan.href = "#";
  }

  blogContainer.style.display = 'flex';


  if (userData.twitter_username) {
    twitterSpan.textContent = `@${userData.twitter_username}`;
    twitterSpan.href = `https://twitter.com/${userData.twitter_username}`;
  } else {
    twitterSpan.textContent = "No Twitter";
    twitterSpan.href = "#";
  }
  twitterContainer.style.display = 'flex';

  profileContainer.classList.remove('hidden');
}


function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}


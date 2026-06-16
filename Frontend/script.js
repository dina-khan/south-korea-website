// Creating empty string variables which will store the templates for 
// homepage, bcn page, cybersecurity page, gaming page and timeline.
let homeTemplate = "";
let timelineTemplate = "";
let cybersecurityTemplateplate = "";
let gamingTemplate = "";
let bcnTemplate = "";

// Creating null variables which will store the JSON data about
// cybersecurity, gaming, bcn, and timeline.
let timelineData = null;
let cybersecurityData = null;
let gamingData = null;
let bcnData = null;

/** Note: The global variables above are created which will 
 * store fetched templates and data when the DOM content loads.
 * So that data/templates do not have to be fetched repeatedly */

// This function runs when the website loads. 
// It calls a function to fetch templates, which in t
document.addEventListener('DOMContentLoaded', () => {
  fetchTemplates();
});

// This function uses Promise.all to fetch all templates
// and store them in global variables. After fetching templates,
// it calls another function to fetch JSON data from the api endpoints.
function fetchTemplates() {
  /** START OF CODE I WROTE MYSELF, INSPIRED FROM 
   * https://stackoverflow.com/questions/44149055/using-fetch-to-then-compile-a-handlebarsjs-template-inside-a-promise */

  // Using Promise.all to fetch all templates. 
  // Converting the responses to plain text
  Promise.all([
    // fetching home page template
    fetch('templates/home-template.hbs').then(response => response.text()),
    // fetching timeline component template
    fetch('templates/timeline-template.hbs').then(response => response.text()),
    // fetching cybersecurity page template
    fetch('templates/security-page-template.hbs').then(response => response.text()),
    // fetching gaming page template
    fetch('templates/gaming-page-template.hbs').then(response => response.text()),
    // fetching bcn page template
    fetch('templates/bcn-page-template.hbs').then(response => response.text())
  ])

  /** END OF CODE I WROTE MYSELF, INSPIRED FROM 
   * https://stackoverflow.com/questions/44149055/using-fetch-to-then-compile-a-handlebarsjs-template-inside-a-promise */

  /** START OF CODE I WROTE MYSELF */

  .then(([home, timeline, security, gaming, bcn]) => {
    // After all templates have been fetched, storing them in global variables
    homeTemplate = home;
    timelineTemplate = timeline;
    cybersecurityTemplateplate = security;
    gamingTemplate = gaming;
    bcnTemplate = bcn;

    // After fetching templates, fetching JSON data from api endpoints.
    fetchData();
  })
  .catch(err => console.error(err));

  /** END OF CODE I WROTE MYSELF */
}

/** START OF CODE I WROTE MYSELF */

// This function uses Promise.all to fetch JSON data from the api endpoints,
// and store them in global variables. After fetching all data, 
// it calls another function to make the header/footer links and dropdown navigation menu functional.
// Additionally, it calls a function to render the home page.
function fetchData() {

  // Using Promise.all to fetch all JSON data from endpoints.
  // Converting the responses to json format
  Promise.all([
    // Fetching timeline data from endpoint 
    fetch('http://localhost:3000/api/timeline').then(response => response.json()),
    // Fetching bcn data from endpoint
    fetch('http://localhost:3000/api/bcn').then(response => response.json()),
    // Fetching cybersecurity data from endpoint
    fetch('http://localhost:3000/api/cybersecurity').then(response => response.json()),
    // Fetching gaming data from endpoint
    fetch('http://localhost:3000/api/gaming').then(response => response.json())
  ])
  .then(([timeline, bcn, security, gaming]) => {
    // After fetching all JSON data from api endpoints,
    // validating it
    if (!validateTimeline(timeline) || // validates timeline data
        !validateBCN(bcn) || // validates bcn data
        !validateCybersecurity(security) || //validates cybersecurity data
        !validateGaming(gaming)) { // validates gaming data

      return; // returning if any of the data is invalid

    }

    // After validating all JSON data objects,
    // storing them in global variables
    timelineData = timeline;
    bcnData = bcn;
    cybersecurityData = security;
    gamingData = gaming;

    // This function adds functionality to the header/footer links
    // and dropdown navigation menu.
    navigation();

    // This function compiles the home page,
    // and adds all functionality to home page elements
    renderHome();
  })
  .catch(err => console.error(err));
}

/** END OF CODE I WROTE MYSELF */

/** START OF CODE I WROTE MYSELF, INSPIRED FROM 
 * https://www.w3schools.com/js/js_typeof.asp */

// This function validates timeline data,
// It returns false if the data is null
// or does not have string title/introduction fields
// It returns false if the data does not have an 'events' array,
// or if any event does not have a string title/description property
function validateTimeline(data) {

  // returning false if the timeline data is null
  if (!data) {
    console.error('null timeline data');
    return false;
  }

  // returning false if the timeline data object does not have a 
  // string title/introduction
  if (typeof data.title !== 'string' ||
      typeof data.introduction !== 'string') {

    console.error("timeline data does not have string title/introduction");
    return false;
  }

  // returning false if the timeline data does not have an events array
  if (!Array.isArray(data.events)) {
    console.error("timeline data does not have 'events' array");
    return false;
  }

  // Iterating over all objects in the timeline 'events' array,
  for (let i = 0; i < data.events.length; i++) {
    // returning false if the event does not have a string year/description property
    if (typeof data.events[i].year !== 'string' || typeof data.events[i].description !== 'string') {
      console.error("timeline event does not have string year/description");
      return false;
    }
  }

  // returning true if the data is valid
  return true; 
}

// This function validates bcn data,
// It returns false if the data is null, or 
// if the bcn data object does not have a 
// string title/firstParagraph/secondParagraph
function validateBCN(data) {
  // returning false if the bcn data is null
  if (!data) {
    console.error('null bcn data');
    return false;
  }

  // returning false if the bcn data object does not have a 
  // string title/first paragraph/ second paragraph
  if (typeof data.title !== 'string' ||
    typeof data.firstParagraph !== 'string' ||
    typeof data.secondParagraph !== 'string') {

    console.error("bcn data does not have string title/paragraphs");
    return false;
  }

  // returning true if the data is valid
  return true;
}

// This function validates cybersecurity data,
// It returns false if the data is null
// or does not have string title/introduction fields
// It returns false if the data does not have an 'events' array,
// or if any event does not have a string title/description property
function validateCybersecurity(data) {
  // returning false if the cybersecurity data object is null
  if (!data) {
    console.error('null cybersecurity data');
    return false;
  }

  // returning false if the cybersecurity data object does not have a 
  // string title/introduction
  if (typeof data.title !== 'string' ||
      typeof data.introduction !== 'string') {

    console.error("cybersecurity data does not have string title/introduction");
    return false;
  }

  // returning false if the cybersecurity data does not have an events array
  if (!Array.isArray(data.events)) {
    console.error("cybersecurity data does not have 'events' array");
    return false;
  }

  // Iterating over all objects in the cybersecurity 'events' array,
  for (let i = 0; i < data.events.length; i++) {
    // returning false if the event does not have a string title/description property
    if (typeof data.events[i].title !== 'string' || typeof data.events[i].description !== 'string') {
      console.error("cybersecurity data does not have string title/description");
      return false;
    }
  }

  // returning true if the data is valid
  return true; 
}

// This function validates gaming data,
// It returns false if the data is null
// or does not have string title/introduction fields.
// It returns false if the data does not have 
// objects 'gamingCulture' and 'gameDevelopment',
// or if these objects do not have a string title/description property
function validateGaming(data) {
  // returning false if the cybersecurity data object is null
  if (!data) {
    console.error('null cybersecurity data');
    return false;
  }

  // returning false if the gaming data object does not have a 
  // string title/introduction
  if (typeof data.title !== 'string' ||
      typeof data.introduction !== 'string') {

        console.error("gaming data does not have string title/introduction");
        return false;
  }

  // Returning false if the gaming data does not contain
  // objects 'gamingCulture' and 'gameDevelopment'
  if (typeof data.gameDevelopment !== 'object' ||
      typeof data.gamingCulture !== 'object') {

    console.error('gaming data does not have gamingCulture/gameDevelopment object');
    return false;
  }

  // returning false if the objects 'gamingCulture' and 'gameDevelopment' 
  // do not have a string title/description
  if (typeof data.gameDevelopment.title !== 'string' ||
      typeof data.gameDevelopment.description !== 'string' ||
      typeof data.gamingCulture.title !== 'string' ||
      typeof data.gamingCulture.description !== 'string') {
    
        console.error("gamingCulture/gameDevelopment do not have a string title/description");
        return false;
  }

  // returning true if the data is valid
  return true;
}

/** END OF CODE I WROTE MYSELF, INSPIRED FROM 
 * https://www.w3schools.com/js/js_typeof.asp */

// This function adds click event listeners to the header/footer links
// so they render the correct pages. 
// It also adds a click event listener to the dropdown menu icon, 
// so the dropdown menu appears/dissapears when the icon is clicked
function navigation() {

  /** START OF CODE I WROTE MYSELF */

  // Getting the header/footer home page links by selecting their ids.
  document.querySelectorAll('#homeLink, #homeLinkFooter')
  // Iterating over the header/footer links
  .forEach(link => {
    // Attaching a click event listener to the link
    link.addEventListener('click', () => {
      // Rendering the homepage
      renderHome();
    });
  });

  // Getting the header/footer bcn page links by selecting their ids.
  document.querySelectorAll('#bcnLink, #bcnLinkFooter')
  // Iterating over the header/footer links
  .forEach(link => {
    // Attaching a click event listener to the link
    link.addEventListener('click', () => {
      // Rendering the bcn page
      renderBCN();
    });
  });

  // Getting the header/footer cybersecurity page links by selecting their ids.
  document.querySelectorAll('#cybersecurityLink, #cybersecurityLinkFooter')
  // Iterating over the header/footer links
  .forEach(link => {
    // Attaching a click event listener to the link
    link.addEventListener('click', () => {
      // Rendering the cybersecurity page
      renderCybersecurityPage();
    });
  });

  // Getting the header/footer gaming page links by selecting their ids.
  document.querySelectorAll('#gamingLink, #gamingLinkFooter')
  // Iterating over the header/footer links
  .forEach(link => {
    // Attaching a click event listener to the link
    link.addEventListener('click', () => {
      // Rendering the gaming page
      renderGamingPage();
    });
  });

  /** END OF CODE I WROTE MYSELF */

  /** START OF CODE ADAPTED FROM 
  * https://www.youtube.com/watch?v=flItyHiDm7E */

  // Attaching click event listener to dropdown menu icon.
  document.getElementById('dropdownIcon').addEventListener('click', () => {
    // Toggling the 'active' state of the navigation menu
    // so the dropdown menu appears/dissapears when the icon is clicked
    document.getElementById('navigationLinks').classList.toggle('active');
  });

  /** END OF CODE ADAPTED FROM 
  * https://www.youtube.com/watch?v=flItyHiDm7E */
}

// This function compiles the home page handlebars template,
// and renders it within the 'content' div. 
// It also renders the timeline on the homepage, and adds functionality to it.
// Additionally, it adds functionality to the learn more links.
function renderHome() {

  /** START OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */

  // compiling handlebars template for the home page
  const template = Handlebars.compile(homeTemplate);

  //Rendering the homepage within the 'content' div
  document.getElementById('content').innerHTML = template();

  /** END OF CODE I WROTE MYSELF, INSPIRED FROM
  * https://handlebarsjs.com/installation/precompilation.html#getting-started */

  /** START OF CODE I WROTE MYSELF */

  // Attaches click event listeners to the learn more links 
  // on the homepage, so they render their respective pages
  learnMoreLinks();

  // This function renders the timeline on the homepage
  // and adds functionality to it.
  renderTimeline();

  /** END OF CODE I WROTE MYSELF */
}

/** START OF CODE I WROTE MYSELF */

// This function attaches click event listeners to the 
// learn more links on the homepage, so they render the correct pages
function learnMoreLinks() {

  // Attaching click event listener to the learn more about bcn link
  document.getElementById('learnMoreBCN').addEventListener('click', () => {
    // Rendering the bcn page
    renderBCN();
  });

  // Attaching click event listener to the learn more about cybersecurity link
  document.getElementById('learnMoreSecurity').addEventListener('click', () => {
    // Rendering the cybersecurity page
    renderCybersecurityPage();
  });

  // Attaching click event listener to the learn more about gaming link
  document.getElementById('learnMoreGaming').addEventListener('click', () => {
    // Rendering the gaming page
    renderGamingPage();
  });
}

/** END OF CODE I WROTE MYSELF */

// This function compiles the cybersecurity page handlebars template,
// passes the JSON cybersecurity data to the template, and renders it 
// within the 'content' div. 
function renderCybersecurityPage() {
  /** START OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */

  // compiling handlebars template for the cybersecurity page
  const template = Handlebars.compile(cybersecurityTemplateplate);

  //Passing the JSON cybersecurity data to the handlebars cybersecurity page template,
  //and displaying it within the 'content' div
  document.getElementById('content').innerHTML = template(cybersecurityData);

  /** END OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */
}

// This function compiles the bcn page handlebars template,
// passes the JSON bcn data to the template, and renders it 
// within the 'content' div. 
function renderBCN() {
  /** START OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */

  // compiling handlebars template for the bcn page
  const template = Handlebars.compile(bcnTemplate);

  //Passing the JSON bcn data to the handlebars bcn page template,
  //and displaying it within the 'content' div
  document.getElementById('content').innerHTML = template(bcnData);
  
  /** END OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */
}

// This function compiles the gaming page handlebars template,
// passes the JSON gaming data to the template, and renders it 
// within the 'content' div. It also creates scrolling functionality 
// for the next/back buttons on the gaming page
function renderGamingPage() {

  /** START OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */

  // compiling handlebars template for the gaming page
  const template = Handlebars.compile(gamingTemplate);

  //Passing the JSON gaming data to the handlebars gaming page template,
  //and displaying it within the 'content' div
  document.getElementById('content').innerHTML = template(gamingData);

  /** END OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */
  
  /** START OF CODE I WROTE MYSELF */

  // this function creates scrolling functionality for
  // the back/next buttons on the gaming page
  setupGamingScroll();

  /** END OF CODE I WROTE MYSELF */
}

/** START OF CODE ADAPTED FROM
 * https://www.youtube.com/watch?v=gzXyRa7jwk4 */

// This function attaches event listeners to the gaming page back/next buttons.
// Hence, the container displaying gaming developments scrolls according to the button clicks.
function setupGamingScroll() {

  // Attaching click event listener to the back button
  document.getElementById('gamingBackButton').addEventListener('click', () => {
    // The container scrolls backwards to display the previous gaming development.
    // Scrolling by amount of the window's inner width.
    document.getElementById('gamingAchievements').scrollLeft -= window.innerWidth;
  });

  // Attaching event click event listener to the next button
  document.getElementById('gamingNextButton').addEventListener('click', () => {
    // The container scrolls forwards to display the next gaming event.
    // Scrolling by amount of the window's inner width.
    document.getElementById('gamingAchievements').scrollLeft += window.innerWidth;
  });
}

/** END OF CODE ADAPTED FROM
 * https://www.youtube.com/watch?v=gzXyRa7jwk4 */

// This function compiles the timeline handlebars template,
// passes the JSON timeline data to the template, and renders it 
// within the 'timelineHome' div on the home page. 
// It also creates scrolling functionality.
// This function adds functionality to the timeline next/previous buttons
function renderTimeline() {
  /** START OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */

  // compiling handlebars template for the timeline
  const template = Handlebars.compile(timelineTemplate);

  //Passing the JSON timeline data to the handlebars timeline template,
  //and displaying it within the 'content' div
  document.getElementById('timelineHome').innerHTML = template(timelineData);
  
  /** END OF CODE I WROTE MYSELF, INSPIRED FROM
   * https://handlebarsjs.com/installation/precompilation.html#getting-started */

  /** START OF CODE I WROTE MYSELF */

  // This function adds functionality to the timeline dates 
  // and next/previous buttons to display the correct event
  setupTimelineInteractivity(timelineData.events);

  /** END OF CODE I WROTE MYSELF */
}

/** START OF CODE ADAPTED FROM
 * https://www.w3schools.com/howto/howto_js_slideshow.asp */

function setupTimelineInteractivity() {

  // This variable keeps track of the current event index displayed on the timeline.
  // Initially setting it to 0, so that the first event is displayed.
  let eventIndex = 0;

  // Displaying the first event (at index 0)
  displayEvent(eventIndex);
  
  // Click event listener for the back button
  // If the currently displayed timeline event is not the first event, it displays the previous event
  document.getElementById('timelineBackButton').addEventListener('click', () => {
    //If the currently displayed event index is not 0 (not the first event),
    //then displaying the event before it
    if (eventIndex !== 0) {

      // Removing the 'active' state from the previously selected year container,
      // so that the previously selected year is no longer highlighted.
      document.getElementById(eventIndex).classList.remove('active');

      // Decrementing the event index
      eventIndex -= 1;

      // Displaying the event at the previous index
      displayEvent(eventIndex);
    }
  });
  
  // Click event listener for the next button
  // If the currently displayed timeline event is not the last event, it displays the next event
  document.getElementById('timelineNextButton').addEventListener('click', () => {

    //If the currently displayed event index is not equal to the the last event index,
    //then displaying the event after it
    if (eventIndex !== timelineData.events.length - 1) {

      // Removing the 'active' state from the previously selected year container,
      // so that the previously selected year is no longer highlighted.
      document.getElementById(eventIndex).classList.remove('active');

      // Incrementing the event index
      eventIndex += 1;

      // Displaying the event at the next index
      displayEvent(eventIndex);
    }
  });
}

// This function highlights the year container corresponding to the input index.
// It displays the event description for the timeline event at the index from the JSON data.
// It also displays the event image from the assets folder (which has a name matching the index).
function displayEvent(i) {
  // Setting the state of the year div for the i'th year to 'active',
  // so that the selected year div appears highlighted
  document.getElementById(i).classList.add('active');

  // Setting the innerHTML of divs to display the selected 
  // event description and event image in their respective containers:

  // Setting the text displayed in the event description container 
  // to the event description for the i'th event from the JSON timeline data.
  document.getElementById('eventDescription').innerHTML = timelineData.events[i].description;


  // Setting the image displayed in the event image container to a file
  // from assets/timelineEvents/ which has a name matching the index i.
  document.getElementById('eventImage').innerHTML = "<img src = 'assets/timelineEvents/" + i + ".jpg' alt='" + timelineData.events[i].title +"'>";
}

/** END OF CODE ADAPTED FROM FROM
 * https://www.w3schools.com/howto/howto_js_slideshow.asp */



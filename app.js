let components = [];

const componentForm = document.getElementById('componentForm');
const componentsTable = document.getElementById('componentsTable').querySelector('tbody');
const projectForm = document.getElementById('projectForm');
const projectSelect = document.getElementById('projectSelect');
const savedComponentsTable = document.getElementById('savedComponentsTable').querySelector('tbody');

// Add component to table
componentForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const partName = document.getElementById('partName').value;
  const height = document.getElementById('height').value;
  const width = document.getElementById('width').value;
  const depth = document.getElementById('depth').value;

  components.push({partName, height, width, depth});
  updateTable();
  componentForm.reset();
});

function updateTable(){
  componentsTable.innerHTML = '';
  components.forEach(c=>{
    const row = document.createElement('tr');
    row.innerHTML = `<td>${c.partName}</td><td>${c.height}</td><td>${c.width}</td><td>${c.depth}</td>`;
    componentsTable.appendChild(row);
  });
}

// Save or append project
projectForm.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const projectName = document.getElementById('projectName').value;
  if(!projectName) return alert('Enter project name');

  const res = await fetch('/saveProject',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({projectName, components})
  });
  const data = await res.json();
  if(data.success){
    alert(data.message);
    components=[];
    updateTable();
    projectForm.reset();
    loadProjects();
  }
});

// Load saved project names
async function loadProjects(){
  const res = await fetch('/projects');
  const projects = await res.json();
  projectSelect.innerHTML = '<option value="">-- Select Project --</option>';
  projects.forEach(p=>{
    const option = document.createElement('option');
    option.value = p;
    option.textContent = p;
    projectSelect.appendChild(option);
  });
}

// Load selected project components
projectSelect.addEventListener('change', async ()=>{
  const projectName = projectSelect.value;
  if(!projectName) return savedComponentsTable.innerHTML='';
  const res = await fetch(`/projects/${projectName}`);
  const data = await res.json();
  savedComponentsTable.innerHTML='';
  data.components.forEach(c=>{
    const row = document.createElement('tr');
    row.innerHTML = `<td>${c.partName}</td><td>${c.height}</td><td>${c.width}</td><td>${c.depth}</td>`;
    savedComponentsTable.appendChild(row);
  });
});

// Initial load
loadProjects();

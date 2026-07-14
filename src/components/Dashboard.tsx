import { useState } from "react";
export default function CCDERoleDashboard({roleProp}:any) {
  const [selectedFile, setSelectedFile] = useState(null);
  const {role:role1} = roleProp;

  const roles = ['PM', 'Manager','Contractor', 'Reviewer', 'developer'];
  const [role, setRole] = useState(role1);
  const [section, setSection] = useState('Dashboard');
  const roleData = {
    PM: { approvals: 12, tasks: 24, issues: 8, models: 15 },
    Manager: { approvals: 7, tasks: 18, issues: 3, models: 45 },
    Contractor: { approvals: 4, tasks: 16, issues: 11, models: 8 },
    Reviewer: { approvals: 20, tasks: 9, issues: 2, models: 4 },
    developer: { approvals: 3, tasks: 14, issues: 6, models: 10 }
  };

  const metrics = roleData[role1];

  const onFileChange = (event) => {
		setSelectedFile(event.target.files[0]);
	};

  const handleUploadModel=async()=>{
    const file = selectedFile
    let data = new FormData()
    data.append("model-file",file)
    console.log("fileData",data)
     try {
      const resp = await fetch("http://localhost:8080/api/models",{
        method:"POST",
        body: data
      })
       if (!resp.ok) {
                throw new Error(await resp.text());
            }
            const model = await resp.json();
           console.log("model-file",model)
      
     } catch (error) {
      
     }
  }

  return (
    <>
      <div className="app">
        <aside className="sidebar">
          <div className="logo">CCDE Launcher</div>

          {['Dashboard','Tasks','Approvals','Models','Reports'].map(item => (
            <button
              key={item}
              className={`nav-btn ${section === item ? 'active' : ''}`}
              onClick={() => setSection(item)}
            >
              {item}
            </button>
          ))}
        </aside>
        <div className="content">
          <div className="header">
            <div>
              <div className="page-title">{section}</div>
              <div className="subtitle">Role Based CCDE Experience</div>
            </div>
<div><label htmlFor="search_box" >Search</label><input id="search_box" type="text" /></div>
            <select
              className="role-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              {roles.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>

          <div className="container">
            <div className="hero">
              <h2>Welcome, {role}</h2>
              <p>Personalized dashboard based on CCDE responsibilities.</p>
            </div>
            <div className="cards">
              <div className="card"><div className="card-label">Pending Approvals</div><div className="card-value">{metrics.approvals}</div></div>
              <div className="card"><div className="card-label">Active Tasks</div><div className="card-value">{metrics.tasks}</div></div>
              <div className="card"><div className="card-label">Open Issues</div><div className="card-value">{metrics.issues}</div></div>
              <div className="card"><div className="card-label">Models/Documents</div><div className="card-value">{metrics.models}</div></div>
            </div>

            <div className="grid-two">
              <div className="panel">
                <h3>My Tasks</h3>
                <ul>
                  <li>Review submitted model package</li>
                  <li>Complete metadata validation</li>
                  <li>Resolve coordination issues</li>
                  <li>Approve project documents</li>
                </ul>
              </div>

              <div className="panel">
                <h3>Quick Actions</h3>
                <div className="action-grid">
                  <button className="action-btn blue">Submit Model</button>
                  <input className="action-btn green" type="file" onChange={onFileChange}/>
                  <button className="action-btn green" onClick={handleUploadModel}>upload</button>
                  <button className="action-btn purple">Create Review</button>
                  <button className="action-btn orange">Open ACC</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
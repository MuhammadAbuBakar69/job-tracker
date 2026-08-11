import React, { useState, useEffect } from "react";
import "./job-tracker_App.css";

const STAGES = ["Applied", "Phone Screen", "Interview", "Offer", "Rejected"];

const INITIAL_JOBS = [
  {
    id: "1",
    company: "Acme Corp",
    position: "Senior Frontend Engineer",
    status: "Interview",
    date: "2026-08-02",
    salary: "$140,000 - $160,000",
    notes: "System design round scheduled for next Tuesday."
  },
  {
    id: "2",
    company: "Starlight Labs",
    position: "Fullstack React Developer",
    status: "Phone Screen",
    date: "2026-08-05",
    salary: "$130,000",
    notes: "Recruiter screen went great. Waiting for technical test."
  },
  {
    id: "3",
    company: "CloudScale Inc",
    position: "UI Developer",
    status: "Applied",
    date: "2026-08-08",
    salary: "$120,000",
    notes: "Applied via company portal."
  },
  {
    id: "4",
    company: "Nexus AI",
    position: "Staff Software Engineer",
    status: "Offer",
    date: "2026-07-28",
    salary: "$175,000",
    notes: "Official offer letter received! Reviewing benefits package."
  }
];

export default function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("job_tracker_apps");
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    status: "Applied",
    salary: "",
    date: new Date().toISOString().split("T")[0],
    notes: ""
  });

  useEffect(() => {
    localStorage.setItem("job_tracker_apps", JSON.stringify(jobs));
  }, [jobs]);

  const handleCreateJob = (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.position.trim()) return;

    const newJob = {
      id: Date.now().toString(),
      ...formData
    };

    setJobs([...jobs, newJob]);
    setFormData({
      company: "",
      position: "",
      status: "Applied",
      salary: "",
      date: new Date().toISOString().split("T")[0],
      notes: ""
    });
    setModalOpen(false);
  };

  const handleStatusChange = (id, newStatus) => {
    setJobs(jobs.map((job) => (job.id === id ? { ...job, status: newStatus } : job)));
  };

  const handleDeleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const filteredJobs = jobs.filter(
    (j) =>
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.position.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="job-app">
      <header className="job-header">
        <div className="header-title">
          <span className="header-icon">💼</span>
          <div>
            <h1>CareerPipeline</h1>
            <p>Job Application Kanban & Status Tracker</p>
          </div>
        </div>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search company or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <button className="add-job-btn" onClick={() => setModalOpen(true)}>
            + Add Application
          </button>
        </div>
      </header>

      {/* Pipeline Board */}
      <div className="kanban-board">
        {STAGES.map((stage) => {
          const stageJobs = filteredJobs.filter((job) => job.status === stage);

          return (
            <div key={stage} className={`kanban-column column-${stage.toLowerCase().replace(" ", "-")}`}>
              <div className="column-header">
                <h3>{stage}</h3>
                <span className="count-badge">{stageJobs.length}</span>
              </div>

              <div className="column-body">
                {stageJobs.length === 0 ? (
                  <div className="empty-column">No jobs</div>
                ) : (
                  stageJobs.map((job) => (
                    <div key={job.id} className="job-card">
                      <div className="card-top">
                        <h4 className="company-name">{job.company}</h4>
                        <button
                          className="delete-card-btn"
                          onClick={() => handleDeleteJob(job.id)}
                          title="Delete Application"
                        >
                          ✕
                        </button>
                      </div>

                      <p className="job-position">{job.position}</p>

                      {job.salary && <div className="job-salary">💵 {job.salary}</div>}
                      {job.notes && <p className="job-notes">{job.notes}</p>}

                      <div className="card-bottom">
                        <span className="job-date">📅 {job.date}</span>
                        <select
                          className="status-select"
                          value={job.status}
                          onChange={(e) => handleStatusChange(job.id, e.target.value)}
                        >
                          {STAGES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* New Job Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Application</h2>
              <button className="close-btn" onClick={() => setModalOpen(false)}>
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="job-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Position / Role *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Frontend Engineer"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Status Pipeline Stage</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    {STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Date Applied</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Salary Range (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. $130,000 - $150,000"
                  value={formData.salary}
                  onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Notes / Follow-up details</label>
                <textarea
                  rows="3"
                  placeholder="Notes about interviews, contacts, or next steps..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                ></textarea>
              </div>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

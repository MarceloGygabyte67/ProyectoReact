// src/components/AlumnoCard.jsx
const AlumnoCard = ({ nombre, carrera, estado }) => {
  const esMatriculado = estado === 'Matriculado';
  const badgeColor = esMatriculado ? 'bg-success' : 'bg-secondary';
  const accentColor = esMatriculado ? '#198754' : '#6c757d';
  const inicial = nombre ? nombre.trim().charAt(0).toUpperCase() : 'A';

  return (
    <div className="col-md-4 mb-4">
      <style>{`
        .alumno-card-modern {
          border: 1px solid #e2e8f0;
          border-left: 5px solid var(--accent, #0d6efd);
          border-radius: 12px;
          background: #ffffff;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .alumno-card-modern:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12);
        }
        .alumno-avatar {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background-color: #eff6ff;
          color: #0d6efd;
          font-weight: 700;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
      `}</style>

      <div
        className="card alumno-card-modern h-100"
        style={{ '--accent': accentColor }}
      >
        <div className="card-body d-flex flex-column justify-content-between p-3">
          <div className="d-flex align-items-start gap-3 mb-3">
            <div className="alumno-avatar">{inicial}</div>
            <div>
              <h5 className="card-title mb-1 fw-bold text-dark">{nombre}</h5>
              <p className="card-text small text-muted mb-0">{carrera}</p>
            </div>
          </div>

          <div className="pt-2 border-top d-flex justify-content-between align-items-center">
            <span className={`badge rounded-pill px-3 py-2 ${badgeColor}`}>
              {estado}
            </span>
            <div className="d-flex gap-2">
              <button className="btn btn-sm btn-warning text-dark fw-semibold">
                Editar
              </button>
              <button className="btn btn-sm btn-outline-danger fw-semibold">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumnoCard;
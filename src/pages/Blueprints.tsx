import { useNavigate } from 'react-router-dom';
import { useBlueprintStore } from '../store/blueprintStore';
import { Button } from '../components/common';

export function Blueprints() {
  const navigate = useNavigate();
  const { blueprints, deleteBlueprint } = useBlueprintStore();

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This cannot be undone.`)) {
      deleteBlueprint(id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-text-primary mb-1">Blueprints</h1>
          <p className="text-text-secondary text-sm sm:text-[0.9375rem]">Create reusable contract templates</p>
        </div>
        <Button onClick={() => navigate('/blueprints/new')} className="w-full sm:w-auto">
          New Blueprint
        </Button>
      </header>

      {blueprints.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 sm:py-24 px-6 sm:px-8 text-center bg-bg-secondary border border-dashed border-border-primary rounded-xl">
          <div className="mb-6 text-text-muted opacity-50">
            <svg width="48" height="48" className="sm:w-16 sm:h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14,2 14,8 20,8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl text-text-primary mb-2">No blueprints yet</h2>
          <p className="text-text-secondary text-sm sm:text-[0.9375rem] mb-6 max-w-xs">Create your first blueprint to start building contracts</p>
          <Button onClick={() => navigate('/blueprints/new')}>Create Blueprint</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-4 sm:gap-6">
          {blueprints.map((blueprint) => (
            <div key={blueprint.id} className="bg-bg-secondary border border-border-primary rounded-xl p-5 sm:p-6 flex flex-col gap-3 transition-all duration-150 hover:border-accent hover:shadow-[0_0_0_1px_var(--color-accent)]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base sm:text-lg text-text-primary font-semibold">{blueprint.name}</h3>
                <span className="text-[0.6875rem] sm:text-xs font-medium px-2 sm:px-2.5 py-1 bg-bg-tertiary rounded-full text-text-secondary whitespace-nowrap shrink-0">
                  {blueprint.fields.length} field{blueprint.fields.length !== 1 ? 's' : ''}
                </span>
              </div>
              {blueprint.description && (
                <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">{blueprint.description}</p>
              )}
              <div className="mt-auto pt-3">
                <span className="text-xs text-text-muted font-mono">Created {formatDate(blueprint.createdAt)}</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-3 border-t border-border-secondary">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => navigate(`/blueprints/${blueprint.id}`)}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigate(`/contracts/new?blueprint=${blueprint.id}`)}
                >
                  Use Template
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(blueprint.id, blueprint.name)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useBlueprintStore } from '../store/blueprintStore';
import { useContractStore } from '../store/contractStore';
import { Button, Input, Select } from '../components/common';

export function NewContract() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { blueprints } = useBlueprintStore();
  const { createContract } = useContractStore();

  const [name, setName] = useState('');
  const [selectedBlueprintId, setSelectedBlueprintId] = useState('');

  useEffect(() => {
    const blueprintParam = searchParams.get('blueprint');
    if (blueprintParam && blueprints.some((b) => b.id === blueprintParam)) {
      setSelectedBlueprintId(blueprintParam);
    } else if (blueprints.length > 0) {
      setSelectedBlueprintId(blueprints[0].id);
    }
  }, [blueprints, searchParams]);

  const selectedBlueprint = blueprints.find((b) => b.id === selectedBlueprintId);

  const handleCreate = () => {
    if (!name.trim() || !selectedBlueprint) return;
    const contract = createContract(name, selectedBlueprint);
    navigate(`/contracts/${contract.id}`);
  };

  if (blueprints.length === 0) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col items-center justify-center py-16 sm:py-24 px-6 sm:px-8 text-center bg-bg-secondary border border-dashed border-border-primary rounded-xl">
          <div className="mb-6 text-text-muted opacity-50">
            <svg width="48" height="48" className="sm:w-16 sm:h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14,2 14,8 20,8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl text-text-primary mb-2">No blueprints available</h2>
          <p className="text-text-secondary text-sm sm:text-[0.9375rem] mb-6 max-w-xs">You need to create a blueprint before creating a contract</p>
          <Button onClick={() => navigate('/blueprints/new')}>Create Blueprint</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <header className="flex items-center mb-6 sm:mb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <Button variant="ghost" onClick={() => navigate('/contracts')} className="shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Back</span>
          </Button>
          <h1 className="text-xl sm:text-2xl font-display font-semibold text-text-primary">New Contract</h1>
        </div>
      </header>

      <div className="bg-bg-secondary border border-border-primary rounded-xl overflow-hidden">
        <div className="p-4 sm:p-6 lg:p-8 flex flex-col gap-6 sm:gap-8">
          <div className="flex flex-col gap-4 sm:gap-5">
            <Input
              label="Contract Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Client Agreement - Acme Corp"
            />

            <Select
              label="Blueprint Template"
              options={blueprints.map((b) => ({ value: b.id, label: b.name }))}
              value={selectedBlueprintId}
              onChange={(e) => setSelectedBlueprintId(e.target.value)}
            />
          </div>

          {selectedBlueprint && (
            <div className="bg-bg-tertiary border border-border-secondary rounded-lg p-4 sm:p-6">
              <h3 className="text-base text-text-primary mb-2">Template Preview</h3>
              <p className="text-sm text-text-secondary mb-4 sm:mb-5">{selectedBlueprint.description || 'No description'}</p>
              <div>
                <h4 className="text-xs text-text-muted uppercase tracking-wide mb-3">Fields ({selectedBlueprint.fields.length})</h4>
                {selectedBlueprint.fields.length === 0 ? (
                  <p className="text-sm text-text-muted">No fields in this template</p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {selectedBlueprint.fields.map((field) => (
                      <li key={field.id} className="flex flex-wrap items-center gap-2 sm:gap-3 px-3 sm:px-3.5 py-2 sm:py-2.5 bg-bg-secondary rounded">
                        <span className="text-[0.5rem] sm:text-[0.6875rem] font-semibold uppercase px-1.5 sm:px-2 py-0.5 bg-accent/15 text-accent rounded-full tracking-wide">{field.type}</span>
                        <span className="text-xs sm:text-sm text-text-primary">{field.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-4 border-t border-border-secondary">
            <Button variant="secondary" onClick={() => navigate('/contracts')} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={!name.trim() || !selectedBlueprint} className="w-full sm:w-auto">
              Create Contract
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useContractStore } from '../store/contractStore';
import { Button } from '../components/common';
import { StatusBadge } from '../components/contract';
import type { FilterStatus } from '../types';
import { FILTER_STATUS_MAP } from '../types';

export function Contracts() {
  const navigate = useNavigate();
  const { contracts, deleteContract } = useContractStore();
  const [filter, setFilter] = useState<FilterStatus>('all');

  const filteredContracts = useMemo(() => {
    const statuses = FILTER_STATUS_MAP[filter];
    return contracts
      .filter((c) => statuses.includes(c.status))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [contracts, filter]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteContract(id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-text-primary mb-1">Contracts</h1>
          <p className="text-text-secondary text-sm sm:text-[0.9375rem]">Manage your contract documents</p>
        </div>
        <Button onClick={() => navigate('/contracts/new')} className="w-full sm:w-auto">
          New Contract
        </Button>
      </header>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 sm:mb-8 flex-wrap">
        {(['all', 'active', 'pending', 'signed'] as FilterStatus[]).map((f) => (
          <button
            key={f}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-bg-secondary border rounded-lg text-text-secondary text-xs sm:text-sm font-medium cursor-pointer transition-all duration-150 hover:border-text-muted hover:text-text-primary ${filter === f ? 'bg-accent/15 border-accent text-accent' : 'border-border-primary'}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            <span className={`text-[0.6875rem] sm:text-xs font-mono px-1.5 py-0.5 rounded-full ${filter === f ? 'bg-accent text-text-inverse' : 'bg-bg-tertiary'}`}>
              {contracts.filter((c) => FILTER_STATUS_MAP[f].includes(c.status)).length}
            </span>
          </button>
        ))}
      </div>

      {filteredContracts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 sm:py-24 px-6 sm:px-8 text-center bg-bg-secondary border border-dashed border-border-primary rounded-xl">
          <div className="mb-6 text-text-muted opacity-50">
            <svg width="48" height="48" className="sm:w-16 sm:h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14,2 14,8 20,8" />
              <path d="M12 18v-6M9 15l3 3 3-3" />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl text-text-primary mb-2">No contracts found</h2>
          <p className="text-text-secondary text-sm sm:text-[0.9375rem] mb-6 max-w-xs">
            {filter === 'all'
              ? 'Create your first contract from a blueprint'
              : `No contracts match the "${filter}" filter`}
          </p>
          {filter === 'all' && (
            <Button onClick={() => navigate('/contracts/new')}>Create Contract</Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-4 sm:gap-6">
          {filteredContracts.map((contract) => (
            <div key={contract.id} className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-5 flex flex-col gap-3 transition-all duration-150 hover:border-accent-secondary">
              <div className="flex items-start justify-between gap-3">
                <Link to={`/contracts/${contract.id}`} className="text-base sm:text-[1.0625rem] text-text-primary font-semibold no-underline hover:text-accent transition-colors line-clamp-2">
                  {contract.name}
                </Link>
                <StatusBadge status={contract.status} size="sm" />
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                <span className="flex items-center gap-1.5 text-xs text-text-secondary">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14,2 14,8 20,8" />
                  </svg>
                  <span className="truncate max-w-[120px] sm:max-w-none">{contract.blueprintName}</span>
                </span>
                <span className="text-xs text-text-muted font-mono">{formatDate(contract.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-text-muted">
                <span>{contract.fields.length} field{contract.fields.length !== 1 ? 's' : ''}</span>
                <span>·</span>
                <span>
                  {contract.fields.filter((f) => f.value !== '' && f.value !== false).length} filled
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mt-2 pt-3 border-t border-border-secondary">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => navigate(`/contracts/${contract.id}`)}
                >
                  View
                </Button>
                {!['locked', 'revoked'].includes(contract.status) && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(contract.id, contract.name)}
                  >
                    Delete
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

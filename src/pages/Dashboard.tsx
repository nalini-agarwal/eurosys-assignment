import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useContractStore } from '../store/contractStore';
import { useBlueprintStore } from '../store/blueprintStore';
import { Button } from '../components/common';
import { StatusBadge } from '../components/contract';
import type { FilterStatus, Contract } from '../types';
import { FILTER_STATUS_MAP } from '../types';

export function Dashboard() {
  const navigate = useNavigate();
  const { contracts, transitionStatus } = useContractStore();
  const { blueprints } = useBlueprintStore();
  const [filter, setFilter] = useState<FilterStatus>('all');

  const filteredContracts = useMemo(() => {
    const statuses = FILTER_STATUS_MAP[filter];
    return contracts
      .filter((c) => statuses.includes(c.status))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [contracts, filter]);

  const stats = useMemo(() => ({
    total: contracts.length,
    active: contracts.filter((c) => ['created', 'approved', 'sent'].includes(c.status)).length,
    pending: contracts.filter((c) => ['created', 'approved'].includes(c.status)).length,
    signed: contracts.filter((c) => ['signed', 'locked'].includes(c.status)).length,
    blueprints: blueprints.length,
  }), [contracts, blueprints]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleStatusAction = (contract: Contract, action: string) => {
    if (action === 'view') {
      navigate(`/contracts/${contract.id}`);
      return;
    }
    transitionStatus(contract.id, action as Contract['status']);
  };

  const getAvailableActions = (contract: Contract) => {
    const actions: { label: string; action: string; variant: 'primary' | 'secondary' | 'danger' }[] = [];
    
    switch (contract.status) {
      case 'created':
        actions.push({ label: 'Approve', action: 'approved', variant: 'primary' });
        actions.push({ label: 'Revoke', action: 'revoked', variant: 'danger' });
        break;
      case 'approved':
        actions.push({ label: 'Send', action: 'sent', variant: 'primary' });
        break;
      case 'sent':
        actions.push({ label: 'Mark Signed', action: 'signed', variant: 'primary' });
        actions.push({ label: 'Revoke', action: 'revoked', variant: 'danger' });
        break;
      case 'signed':
        actions.push({ label: 'Lock', action: 'locked', variant: 'primary' });
        break;
    }
    
    return actions;
  };

  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-text-primary mb-1">Dashboard</h1>
          <p className="text-text-secondary text-sm sm:text-[0.9375rem]">Manage your contracts and blueprints</p>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <Button variant="secondary" onClick={() => navigate('/blueprints/new')} className="flex-1 sm:flex-none">
            New Blueprint
          </Button>
          <Button onClick={() => navigate('/contracts/new')} className="flex-1 sm:flex-none">
            New Contract
          </Button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-5 flex flex-col gap-1">
          <span className="font-display text-2xl sm:text-3xl font-semibold text-text-primary leading-none">{stats.total}</span>
          <span className="text-[0.6875rem] sm:text-xs text-text-muted font-medium">Total Contracts</span>
        </div>
        <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-5 flex flex-col gap-1">
          <span className="font-display text-2xl sm:text-3xl font-semibold text-status-approved leading-none">{stats.active}</span>
          <span className="text-[0.6875rem] sm:text-xs text-text-muted font-medium">Active</span>
        </div>
        <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-5 flex flex-col gap-1">
          <span className="font-display text-2xl sm:text-3xl font-semibold text-status-created leading-none">{stats.pending}</span>
          <span className="text-[0.6875rem] sm:text-xs text-text-muted font-medium">Pending</span>
        </div>
        <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-5 flex flex-col gap-1">
          <span className="font-display text-2xl sm:text-3xl font-semibold text-accent leading-none">{stats.signed}</span>
          <span className="text-[0.6875rem] sm:text-xs text-text-muted font-medium">Signed</span>
        </div>
        <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-5 flex flex-col gap-1 col-span-2 sm:col-span-1">
          <span className="font-display text-2xl sm:text-3xl font-semibold text-text-primary leading-none">{stats.blueprints}</span>
          <span className="text-[0.6875rem] sm:text-xs text-text-muted font-medium">Blueprints</span>
        </div>
      </div>

      {/* Contracts Table */}
      <div className="bg-bg-secondary border border-border-primary rounded-xl overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-border-secondary gap-4">
          <h2 className="text-lg font-display font-semibold text-text-primary">Contracts</h2>
          <div className="flex gap-1 bg-bg-tertiary p-1 rounded-lg overflow-x-auto">
            {(['all', 'active', 'pending', 'signed'] as FilterStatus[]).map((f) => (
              <button
                key={f}
                className={`px-3 sm:px-4 py-2 bg-transparent border-none rounded text-text-secondary text-xs font-medium transition-all duration-150 cursor-pointer hover:text-text-primary whitespace-nowrap ${filter === f ? 'bg-bg-elevated text-text-primary shadow-sm' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {filteredContracts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-6 sm:px-8 text-center text-text-secondary">
            <div className="mb-4 opacity-40">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14,2 14,8 20,8" />
              </svg>
            </div>
            <h3 className="text-lg text-text-primary mb-2">No contracts found</h3>
            <p className="text-sm mb-6 max-w-xs">
              {filter === 'all'
                ? 'Create your first contract to get started'
                : `No contracts match the "${filter}" filter`}
            </p>
            {filter === 'all' && (
              <Button onClick={() => navigate('/contracts/new')}>Create Contract</Button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wide border-b border-border-secondary">Contract Name</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wide border-b border-border-secondary">Blueprint</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wide border-b border-border-secondary">Status</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wide border-b border-border-secondary">Created</th>
                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-text-muted uppercase tracking-wide border-b border-border-secondary">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContracts.map((contract) => (
                    <tr key={contract.id} className="transition-colors hover:bg-bg-tertiary">
                      <td className="px-6 py-4 border-b border-border-secondary">
                        <Link to={`/contracts/${contract.id}`} className="text-text-primary font-medium no-underline hover:text-accent transition-colors">
                          {contract.name}
                        </Link>
                      </td>
                      <td className="px-6 py-4 border-b border-border-secondary">
                        <span className="text-text-secondary text-sm">{contract.blueprintName}</span>
                      </td>
                      <td className="px-6 py-4 border-b border-border-secondary">
                        <StatusBadge status={contract.status} size="sm" />
                      </td>
                      <td className="px-6 py-4 border-b border-border-secondary">
                        <span className="text-text-muted text-sm font-mono">{formatDate(contract.createdAt)}</span>
                      </td>
                      <td className="px-6 py-4 border-b border-border-secondary">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleStatusAction(contract, 'view')}
                          >
                            View
                          </Button>
                          {getAvailableActions(contract).map((a) => (
                            <Button
                              key={a.action}
                              size="sm"
                              variant={a.variant}
                              onClick={() => handleStatusAction(contract, a.action)}
                            >
                              {a.label}
                            </Button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List */}
            <div className="md:hidden divide-y divide-border-secondary">
              {filteredContracts.map((contract) => (
                <div key={contract.id} className="p-4 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/contracts/${contract.id}`} className="text-text-primary font-medium no-underline hover:text-accent transition-colors text-[0.9375rem]">
                      {contract.name}
                    </Link>
                    <StatusBadge status={contract.status} size="sm" />
                  </div>
                  <div className="flex items-center gap-3 text-xs text-text-secondary">
                    <span>{contract.blueprintName}</span>
                    <span className="text-text-muted">·</span>
                    <span className="text-text-muted font-mono">{formatDate(contract.createdAt)}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleStatusAction(contract, 'view')}
                    >
                      View
                    </Button>
                    {getAvailableActions(contract).map((a) => (
                      <Button
                        key={a.action}
                        size="sm"
                        variant={a.variant}
                        onClick={() => handleStatusAction(contract, a.action)}
                      >
                        {a.label}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

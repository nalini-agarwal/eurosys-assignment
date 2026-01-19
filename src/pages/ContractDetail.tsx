import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useContractStore } from '../store/contractStore';
import { Button, Modal } from '../components/common';
import { StatusBadge, StatusTimeline } from '../components/contract';
import type { ContractStatus, Field } from '../types';
import { STATUS_TRANSITIONS, STATUS_LABELS } from '../types';

export function ContractDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { contracts, getContract, updateFieldValue, transitionStatus } = useContractStore();
  
  const [contract, setContract] = useState(getContract(id || ''));
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<ContractStatus | null>(null);

  useEffect(() => {
    const updated = getContract(id || '');
    if (!updated) {
      navigate('/contracts');
      return;
    }
    setContract(updated);
  }, [id, contracts, getContract, navigate]);

  if (!contract) {
    return null;
  }

  const isEditable = !['locked', 'revoked'].includes(contract.status);
  const availableTransitions = STATUS_TRANSITIONS[contract.status];

  const handleFieldChange = (fieldId: string, value: string | boolean) => {
    if (!isEditable) return;
    updateFieldValue(contract.id, fieldId, value);
  };

  const handleStatusChange = (newStatus: ContractStatus) => {
    if (newStatus === 'revoked') {
      setPendingAction(newStatus);
      setShowConfirmModal(true);
    } else {
      transitionStatus(contract.id, newStatus);
    }
  };

  const confirmAction = () => {
    if (pendingAction) {
      transitionStatus(contract.id, pendingAction);
    }
    setShowConfirmModal(false);
    setPendingAction(null);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatFullDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getActionLabel = (status: ContractStatus): string => {
    switch (status) {
      case 'approved': return 'Approve';
      case 'sent': return 'Send';
      case 'signed': return 'Mark as Signed';
      case 'locked': return 'Lock';
      case 'revoked': return 'Revoke';
      default: return STATUS_LABELS[status];
    }
  };

  const renderFieldInput = (field: Field) => {
    const baseClass = `w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-bg-secondary border border-border-primary rounded-lg text-text-primary text-sm sm:text-[0.9375rem] transition-all duration-150 focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 disabled:opacity-60 disabled:cursor-not-allowed`;

    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            value={(field.value as string) || ''}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            placeholder="Enter text..."
            disabled={!isEditable}
            className={baseClass}
          />
        );
      case 'date':
        return (
          <input
            type="date"
            value={(field.value as string) || ''}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            disabled={!isEditable}
            className={baseClass}
          />
        );
      case 'checkbox':
        return (
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={(field.value as boolean) || false}
              onChange={(e) => handleFieldChange(field.id, e.target.checked)}
              disabled={!isEditable}
              className="w-5 h-5 accent-accent"
            />
            <span className="text-sm sm:text-[0.9375rem] text-text-primary">Confirmed</span>
          </label>
        );
      case 'signature':
        return (
          <div className="relative">
            <input
              type="text"
              value={(field.value as string) || ''}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              placeholder="Type your signature..."
              disabled={!isEditable}
              className={`${baseClass} pr-20 sm:pr-24`}
              style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive", fontSize: '1.125rem' }}
            />
            <span className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-[0.5rem] sm:text-[0.6875rem] text-text-muted uppercase tracking-wide">Signature</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <Button variant="ghost" onClick={() => navigate('/contracts')} className="shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Back</span>
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-end">
          {availableTransitions.map((status) => (
            <Button
              key={status}
              variant={status === 'revoked' ? 'danger' : 'primary'}
              onClick={() => handleStatusChange(status)}
              className="flex-1 sm:flex-none"
            >
              {getActionLabel(status)}
            </Button>
          ))}
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_300px] gap-6 lg:gap-8">
        {/* Main Content */}
        <div className="flex flex-col gap-6 sm:gap-8 order-2 lg:order-1">
          {/* Contract Header Card */}
          <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-3">
              <h1 className="text-xl sm:text-2xl font-display font-semibold text-text-primary">{contract.name}</h1>
              <StatusBadge status={contract.status} />
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-text-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14,2 14,8 20,8" />
              </svg>
              <span className="truncate">{contract.blueprintName}</span>
              <span className="text-text-muted">·</span>
              <span className="hidden sm:inline">Created {formatFullDate(contract.createdAt)}</span>
              <span className="sm:hidden">{formatDate(contract.createdAt)}</span>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-6">
            <h2 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-4">Status</h2>
            <StatusTimeline currentStatus={contract.status} />
          </div>

          {/* Fields */}
          <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-6">
            <h2 className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-4">Fields</h2>
            {!isEditable && (
              <div className="flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 bg-bg-tertiary border border-border-secondary rounded-lg text-xs sm:text-sm text-text-secondary mb-4 sm:mb-6">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                <span>This contract is {contract.status} and cannot be edited</span>
              </div>
            )}
            <div className="flex flex-col gap-4">
              {contract.fields.length === 0 ? (
                <p className="text-text-muted text-center py-6 sm:py-8 text-sm">No fields in this contract</p>
              ) : (
                contract.fields.map((field) => (
                  <div key={field.id} className="bg-bg-tertiary border border-border-secondary rounded-lg overflow-hidden">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-border-secondary">
                      <span className="text-[0.5rem] sm:text-[0.625rem] font-semibold uppercase px-1.5 sm:px-2 py-0.5 bg-accent/15 text-accent rounded-full tracking-wide">{field.type}</span>
                      <span className="text-xs sm:text-sm font-medium text-text-primary">{field.label}</span>
                    </div>
                    <div className="p-3 sm:p-4">
                      {renderFieldInput(field)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col gap-4 sm:gap-6 order-1 lg:order-2 lg:flex-col">
          {/* Contract Info */}
          <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-5">
            <h3 className="text-sm text-text-primary mb-3 sm:mb-4 pb-2 sm:pb-3 border-b border-border-secondary">Contract Info</h3>
            <dl className="flex flex-col gap-2 sm:gap-3">
              {[
                { label: 'ID', value: contract.id.slice(0, 8), mono: true },
                { label: 'Blueprint', value: contract.blueprintName },
                { label: 'Status', value: STATUS_LABELS[contract.status] },
                { label: 'Created', value: new Date(contract.createdAt).toLocaleDateString() },
                { label: 'Last Updated', value: new Date(contract.updatedAt).toLocaleDateString() },
                { label: 'Fields', value: `${contract.fields.length} total` },
                { label: 'Completed', value: `${contract.fields.filter((f) => f.value !== '' && f.value !== false).length} filled` },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center gap-2">
                  <dt className="text-xs text-text-muted">{item.label}</dt>
                  <dd className={`text-xs text-text-primary font-medium truncate max-w-[120px] sm:max-w-[140px] ${item.mono ? 'font-mono' : ''}`}>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quick Actions */}
          <div className="bg-bg-secondary border border-border-primary rounded-xl p-4 sm:p-5">
            <h3 className="text-sm text-text-primary mb-3 sm:mb-4 pb-2 sm:pb-3 border-b border-border-secondary">Quick Actions</h3>
            <div className="flex flex-col gap-2">
              {availableTransitions.length > 0 ? (
                availableTransitions.map((status) => (
                  <Button
                    key={status}
                    variant={status === 'revoked' ? 'danger' : 'secondary'}
                    size="sm"
                    onClick={() => handleStatusChange(status)}
                    className="w-full justify-center"
                  >
                    {getActionLabel(status)}
                  </Button>
                ))
              ) : (
                <p className="text-sm text-text-muted text-center py-2">No actions available</p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Confirm Modal */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirm Action"
        size="sm"
      >
        <div className="flex flex-col gap-4 sm:gap-6">
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed">Are you sure you want to revoke this contract? This action cannot be undone.</p>
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3">
            <Button variant="secondary" onClick={() => setShowConfirmModal(false)} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmAction} className="w-full sm:w-auto">
              Revoke Contract
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

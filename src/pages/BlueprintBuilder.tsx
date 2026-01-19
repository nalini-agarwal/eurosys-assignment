import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBlueprintStore } from '../store/blueprintStore';
import { Button, Input, Textarea, Select, Modal } from '../components/common';
import type { FieldType, Field, Position } from '../types';

const FIELD_TYPE_OPTIONS = [
  { value: 'text', label: 'Text Input' },
  { value: 'date', label: 'Date Picker' },
  { value: 'signature', label: 'Signature' },
  { value: 'checkbox', label: 'Checkbox' },
];

interface DragState {
  fieldId: string | null;
  startPos: Position;
  offset: Position;
}

export function BlueprintBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLDivElement>(null);

  const { blueprints, addBlueprint, updateBlueprint, addField, removeField } = useBlueprintStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isNew, setIsNew] = useState(true);
  const [blueprintId, setBlueprintId] = useState<string | null>(null);
  const [fields, setFields] = useState<Field[]>([]);

  const [showAddField, setShowAddField] = useState(false);
  const [newFieldType, setNewFieldType] = useState<FieldType>('text');
  const [newFieldLabel, setNewFieldLabel] = useState('');

  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [dragState, setDragState] = useState<DragState>({ fieldId: null, startPos: { x: 0, y: 0 }, offset: { x: 0, y: 0 } });

  useEffect(() => {
    if (id && id !== 'new') {
      const blueprint = blueprints.find((b) => b.id === id);
      if (blueprint) {
        setName(blueprint.name);
        setDescription(blueprint.description);
        setFields(blueprint.fields);
        setBlueprintId(blueprint.id);
        setIsNew(false);
      } else {
        navigate('/blueprints');
      }
    }
  }, [id, blueprints, navigate]);

  const handleSave = () => {
    if (!name.trim()) return;

    if (isNew) {
      const newBlueprint = addBlueprint(name, description);
      fields.forEach((f) => addField(newBlueprint.id, f));
      navigate('/blueprints');
    } else if (blueprintId) {
      updateBlueprint(blueprintId, { name, description, fields });
      navigate('/blueprints');
    }
  };

  const handleAddField = () => {
    if (!newFieldLabel.trim()) return;

    const newField: Field = {
      id: `temp-${Date.now()}`,
      type: newFieldType,
      label: newFieldLabel,
      position: { x: 50, y: 50 + fields.length * 80 },
    };

    setFields([...fields, newField]);
    setNewFieldLabel('');
    setShowAddField(false);
  };

  const handleRemoveField = (fieldId: string) => {
    setFields(fields.filter((f) => f.id !== fieldId));
    if (selectedField === fieldId) setSelectedField(null);
    if (!isNew && blueprintId) {
      removeField(blueprintId, fieldId);
    }
  };

  const handleMouseDown = (e: React.MouseEvent, fieldId: string) => {
    if (!canvasRef.current) return;

    const field = fields.find((f) => f.id === fieldId);
    if (!field) return;

    const rect = canvasRef.current.getBoundingClientRect();
    setDragState({
      fieldId,
      startPos: field.position,
      offset: {
        x: e.clientX - rect.left - field.position.x,
        y: e.clientY - rect.top - field.position.y,
      },
    });
    setSelectedField(fieldId);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragState.fieldId || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const newX = Math.max(0, Math.min(rect.width - 200, e.clientX - rect.left - dragState.offset.x));
    const newY = Math.max(0, Math.min(rect.height - 60, e.clientY - rect.top - dragState.offset.y));

    setFields(fields.map((f) =>
      f.id === dragState.fieldId
        ? { ...f, position: { x: newX, y: newY } }
        : f
    ));
  };

  const handleMouseUp = () => {
    setDragState({ fieldId: null, startPos: { x: 0, y: 0 }, offset: { x: 0, y: 0 } });
  };

  const getFieldIcon = (type: FieldType) => {
    switch (type) {
      case 'text':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7V4h16v3M9 20h6M12 4v16" />
          </svg>
        );
      case 'date':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        );
      case 'signature':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 17c3-2 6 2 9 0s6-4 9-2" />
            <line x1="3" y1="21" x2="21" y2="21" />
          </svg>
        );
      case 'checkbox':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <polyline points="9,11 12,14 22,4" />
          </svg>
        );
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] -m-4 sm:-m-6 lg:-m-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-3 sm:py-4 bg-bg-secondary border-b border-border-primary gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <Button variant="ghost" onClick={() => navigate('/blueprints')} className="shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Back</span>
          </Button>
          <h1 className="text-lg sm:text-xl font-display font-semibold text-text-primary truncate">{isNew ? 'New Blueprint' : 'Edit Blueprint'}</h1>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <Button variant="secondary" onClick={() => navigate('/blueprints')} className="flex-1 sm:flex-none">
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!name.trim()} className="flex-1 sm:flex-none">
            {isNew ? 'Create' : 'Save'}
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full lg:w-80 bg-bg-secondary border-b lg:border-b-0 lg:border-r border-border-primary overflow-y-auto flex flex-col max-h-64 lg:max-h-none">
          <div className="p-4 sm:p-6 border-b border-border-secondary flex flex-col gap-4">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide">Details</h3>
            <Input
              label="Blueprint Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Standard NDA"
            />
            <Textarea
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this template for?"
              rows={2}
            />
          </div>

          <div className="p-4 sm:p-6 flex-1 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wide">Fields</h3>
              <Button size="sm" onClick={() => setShowAddField(true)}>
                Add Field
              </Button>
            </div>

            {fields.length === 0 ? (
              <p className="text-sm text-text-muted text-center py-4 lg:py-8">No fields added yet</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {fields.map((field) => (
                  <li
                    key={field.id}
                    className={`flex items-center gap-3 p-3 bg-bg-tertiary border rounded-lg cursor-pointer transition-all duration-150 hover:border-border-primary ${selectedField === field.id ? 'border-accent bg-accent/10' : 'border-border-secondary'}`}
                    onClick={() => setSelectedField(field.id)}
                  >
                    <span className="flex items-center justify-center w-7 h-7 bg-bg-elevated rounded text-text-secondary shrink-0">
                      {getFieldIcon(field.type)}
                    </span>
                    <span className="flex-1 text-sm text-text-primary font-medium truncate">{field.label}</span>
                    <button
                      className="flex items-center justify-center w-6 h-6 bg-transparent border-none rounded text-text-muted cursor-pointer hover:bg-status-revoked hover:text-white transition-all duration-150 shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveField(field.id);
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* Canvas Area */}
        <div className="flex-1 flex flex-col bg-bg-primary overflow-hidden min-h-0">
          <div className="flex items-center justify-between px-4 sm:px-6 py-2 sm:py-3 bg-bg-tertiary border-b border-border-secondary text-xs text-text-secondary">
            <span>Document Preview</span>
            <span className="text-text-muted hidden sm:inline">Drag fields to position them</span>
          </div>
          <div
            ref={canvasRef}
            className="flex-1 p-4 sm:p-8 overflow-auto flex justify-center"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <div className="w-full max-w-[600px] min-h-[500px] lg:min-h-[800px] bg-bg-paper border border-border-primary rounded-xl relative shadow-2xl bg-[linear-gradient(var(--color-border-secondary)_1px,transparent_1px),linear-gradient(90deg,var(--color-border-secondary)_1px,transparent_1px)] bg-[size:20px_20px]">
              {fields.map((field) => (
                <div
                  key={field.id}
                  className={`absolute flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-bg-secondary border-2 border-dashed rounded-lg cursor-move select-none transition-all duration-150 min-w-[140px] sm:min-w-[180px] hover:border-accent-secondary ${selectedField === field.id ? 'border-accent border-solid shadow-[0_0_0_3px_rgba(240,165,0,0.15)]' : 'border-border-primary'} ${dragState.fieldId === field.id ? 'opacity-80 z-10' : ''}`}
                  style={{ left: field.position.x, top: field.position.y }}
                  onMouseDown={(e) => handleMouseDown(e, field.id)}
                >
                  <span className="flex items-center justify-center text-accent">{getFieldIcon(field.type)}</span>
                  <span className="text-xs font-medium text-text-primary truncate">{field.label}</span>
                </div>
              ))}
              {fields.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-text-muted text-sm p-4 text-center">
                  <p>Add fields from the sidebar and drag them to position</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={showAddField} onClose={() => setShowAddField(false)} title="Add Field" size="sm">
        <div className="flex flex-col gap-5">
          <Select
            label="Field Type"
            options={FIELD_TYPE_OPTIONS}
            value={newFieldType}
            onChange={(e) => setNewFieldType(e.target.value as FieldType)}
          />
          <Input
            label="Label"
            value={newFieldLabel}
            onChange={(e) => setNewFieldLabel(e.target.value)}
            placeholder="e.g., Full Name"
          />
          <div className="flex justify-end gap-3 mt-2">
            <Button variant="secondary" onClick={() => setShowAddField(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddField} disabled={!newFieldLabel.trim()}>
              Add Field
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

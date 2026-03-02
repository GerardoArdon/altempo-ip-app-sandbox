import { CommonPageProps } from '@/types'
import SeparatorLine from '@/components/Separator/SeparatorLine'
import { useAuthStore } from '@/store/authStore';
import { useEffect, useState, useMemo } from 'react';
import { useModal } from '@/components/hooks/useModal';
import { Modals, Inputs, Spinner } from '@/components';
import { InstrumentSet } from '@/types/musicProject.model';
import { useInstrumentsStore } from './store/useInstrumentStore';
import { api } from '@/services/apiService';
import InstrumentsSection from './Components/InstrumentsSection';
import { useTranslation } from 'react-i18next';
import { isMusicProjectOwner } from '@/utils/profileUtils';
import AvailabilityToggle from '@/components/AvailabilityToggle';
import InstrumentSetTable from './Components/InstrumentSetTable';
import { INSTRUMENT_TYPES, INSTRUMENT_CATEGORIES, useTypeDisplayName, useCategoryDisplayName } from './constants/instrumentConstants';
import { useOnboardingNavigation } from '@/hooks';

const Instruments: React.FC<CommonPageProps> = () => {
  const { t } = useTranslation(['business', 'instruments']);
  const { completeCurrentStep } = useOnboardingNavigation();
  const getTypeDisplayName = useTypeDisplayName();
  const getCategoryDisplayName = useCategoryDisplayName();

  // TODO: Add support for multiple accounts by storing the current music_project index somewhere...
  const { user, musicProjectId } = useAuthStore();
  
  const {
    instruments,
    instrumentTypeList,
    fetchInstrumentTypeList,
    instrumentSets,
    fetchInstrumentSets,
  } = useInstrumentsStore();
  const [isCreatingInstrument, setIsCreatingInstrument] = useState(false);
  const [isCreatingSet, setIsCreatingSet] = useState(false);
  const [isAddingToSet, setIsAddingToSet] = useState(false);
  const [isDeletingSet, setIsDeletingSet] = useState(false);
  const [loadingSets, setLoadingSets] = useState(false);
  const [setToDelete, setSetToDelete] = useState<InstrumentSet | null>(null);

  // Modal state for creating a new instrument
  const { isOpen: isCreateOpen, openModal: openCreateModal, closeModal: closeCreateModal } = useModal();
  // Modal state for creating a new instrument set
  const { isOpen: isCreateSetOpen, openModal: openCreateSetModal, closeModal: closeCreateSetModal } = useModal();
  // Modal state for adding instrument to set
  const { isOpen: isAddToSetOpen, openModal: openAddToSetModal, closeModal: closeAddToSetModal } = useModal();
  // Modal state for deleting instrument set
  const { isOpen: isDeleteSetOpen, openModal: openDeleteSetModal, closeModal: closeDeleteSetModal } = useModal();
  const [newInstrument, setNewInstrument] = useState({
    instrument_id: 0,
    selected_type: 0,
    selected_category: 0,
    type: '',
    brand: '',
    model: '',
    quantity: '',
    price_per_instrument: ''
  });
  const [newInstrumentSet, setNewInstrumentSet] = useState({
    instrument_set_name: ''
  });
  const [addToSetData, setAddToSetData] = useState({
    instrument_set_id: 0,
    instrument: 0,
    quantity: ''
  });
  const [selectedSetForAdding, setSelectedSetForAdding] = useState<any>(null);

  // Type options for the first dropdown
  const typeOptions = useMemo(() => 
    INSTRUMENT_TYPES.map(type => ({
      label: getTypeDisplayName(type.id),
      value: type.id
    })),
    []
  );

  // Category options filtered by selected type
  const categoryOptions = useMemo(() => {
    if (!newInstrument.selected_type) return [];
    
    return INSTRUMENT_CATEGORIES
      .filter(cat => cat.type_id === newInstrument.selected_type)
      .map(cat => ({
        label: getCategoryDisplayName(cat.id),
        value: cat.id
      }));
  }, [newInstrument.selected_type]);

  // Instrument options filtered by selected type and category
  const filteredInstrumentOptions = useMemo(() => {
    if (!newInstrument.selected_type || !newInstrument.selected_category) return [];
    
    return instrumentTypeList.filter(inst => {
      const metadata = inst.metadata;
      if (!metadata) return false;
      
      return metadata.type === newInstrument.selected_type && 
             metadata.category === newInstrument.selected_category;
    });
  }, [newInstrument.selected_type, newInstrument.selected_category, instrumentTypeList]);

  const handleInstrumentChange = (field: string, value: string) => {
    setNewInstrument((prev) => ({ ...prev, [field]: value }));
  };

  const handleTypeChange = (option: { label: string; value: string | number }) => {
    setNewInstrument((prev) => ({ 
      ...prev, 
      selected_type: Number(option.value),
      selected_category: 0, // Reset category when type changes
      instrument_id: 0, // Reset instrument when type changes
      type: option.label
    }));
  };

  const handleCategoryChange = (option: { label: string; value: string | number }) => {
    setNewInstrument((prev) => ({ 
      ...prev, 
      selected_category: Number(option.value),
      instrument_id: 0 // Reset instrument when category changes
    }));
  };

  const handleInstrumentSelection = (option: { label: string; value: string | number }) => {
    setNewInstrument((prev) => ({ 
      ...prev, 
      instrument_id: Number(option.value)
    }));
  };

  const resetInstrumentForm = () => {
    setNewInstrument({ 
      instrument_id: 0, 
      selected_type: 0,
      selected_category: 0,
      type: '', 
      brand: '', 
      model: '', 
      quantity: '', 
      price_per_instrument: '' 
    });
  };

  const handleModalClose = () => {
    if (!isCreatingInstrument) {
      closeCreateModal();
      resetInstrumentForm();
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isCreatingInstrument) return;
    setIsCreatingInstrument(true);

    api.post(`/musician/projects/${musicProjectId}/instruments/`, {
      instrument_id: newInstrument.instrument_id,
      brand: newInstrument.brand,
      model: newInstrument.model,
      quantity: parseInt(newInstrument.quantity),
      price_per_instrument: parseFloat(newInstrument.price_per_instrument)
    })
      .then(async () => {
        closeCreateModal();
        resetInstrumentForm();
        // Trigger refetch by setting lastFetched to null
        const { setLastFetched } = useInstrumentsStore.getState();
        setLastFetched(null);
        
        // Complete onboarding step if in onboarding flow
        await completeCurrentStep({
          showContinuePrompt: true,
          autoRedirect: false
        });
      })
      .finally(() => {
        setIsCreatingInstrument(false);
      });
  };

  // Instrument Sets functions - wrapper to use store with loading state
  const fetchInstrumentSetsWithLoading = async () => {
    if (!musicProjectId) return;
    setLoadingSets(true);
    try {
      await fetchInstrumentSets(musicProjectId);
    } finally {
      setLoadingSets(false);
    }
  };

  const handleCreateSetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreatingSet) return;
    setIsCreatingSet(true);

    api.post(`/musician/projects/${musicProjectId}/instrument-sets/`, newInstrumentSet)
      .then(() => {
        closeCreateSetModal();
        setNewInstrumentSet({ instrument_set_name: '' });
        fetchInstrumentSetsWithLoading();
      })
      .finally(() => {
        setIsCreatingSet(false);
      });
  };

  const handleAddToSetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAddingToSet || !selectedSetForAdding) return;

    // Validate quantity before submitting
    const requestedQuantity = parseInt(addToSetData.quantity);
    const availableQuantity = getAvailableQuantity(addToSetData.instrument);
    
    if (requestedQuantity > availableQuantity) {
      alert(t('instruments:page.sets.modalAdd.quantityExceeded', { available: availableQuantity }));
      return;
    }

    setIsAddingToSet(true);

    api.post(`/musician/projects/${musicProjectId}/instrument-sets/${selectedSetForAdding.id}/add-instrument/`, {
      instrument: parseInt(addToSetData.instrument.toString()),
      quantity: requestedQuantity
    })
      .then(async () => {
        closeAddToSetModal();
        setAddToSetData({ instrument_set_id: 0, instrument: 0, quantity: '' });
        setSelectedSetForAdding(null);
        // Refresh both instrument sets to update available quantities
        await fetchInstrumentSetsWithLoading();
      })
      .catch((error) => {
        console.error('Error adding instrument to set:', error);
        alert(t('instruments:page.sets.modalAdd.error'));
      })
      .finally(() => {
        setIsAddingToSet(false);
      });
  };

  const handleSetChange = (field: string, value: string) => {
    setNewInstrumentSet((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddToSetChange = (field: string, value: string | number) => {
    setAddToSetData((prev) => ({ ...prev, [field]: value }));
  };

  // Calculate available quantity for an instrument (total - sum of quantities in all sets)
  const getAvailableQuantity = (instrumentId: number): number => {
    const instrument = instruments.find(inst => inst.id === instrumentId);
    if (!instrument) return 0;

    const instrumentName = instrument.instrument?.description;
    const instrumentBrand = instrument.brand;
    const instrumentModel = instrument.model;

    // Calculate total quantity used across all instrument sets by matching name, brand, and model
    const usedQuantity = instrumentSets.reduce((total, set) => {
      const matchingInstruments = set.instruments?.filter(item => {
        // Match by name/description - this is a simplified approach
        // You may need to adjust this logic based on your exact data structure
        return item.instrument_name === instrumentName ||
               item.instrument_name.includes(instrumentBrand || '') ||
               item.instrument_name.includes(instrumentModel || '');
      }) || [];
      
      const setTotal = matchingInstruments.reduce((sum, item) => sum + item.quantity, 0);
      return total + setTotal;
    }, 0);

    return instrument.quantity - usedQuantity;
  };

  // Get the maximum allowed quantity based on available instruments
  const getMaxAllowableQuantity = (): number => {
    if (!addToSetData.instrument) return 0;
    return getAvailableQuantity(addToSetData.instrument);
  };

  const openAddToSetModalWithSet = (instrumentSet: any) => {
    setSelectedSetForAdding(instrumentSet);
    openAddToSetModal();
  };

  const handleDeleteSetClick = (instrumentSet: InstrumentSet) => {
    setSetToDelete(instrumentSet);
    openDeleteSetModal();
  };

  const handleDeleteSetConfirm = async () => {
    if (!setToDelete || !musicProjectId) return;
    
    setIsDeletingSet(true);
    
    try {
      await api.delete(`/musician/projects/${musicProjectId}/instrument-sets/${setToDelete.id}/`);
      
      // Refresh instrument sets to update available quantities
      await fetchInstrumentSetsWithLoading();
      
      closeDeleteSetModal();
      setSetToDelete(null);
    } catch (error) {
      console.error('Error deleting instrument set:', error);
    } finally {
      setIsDeletingSet(false);
    }
  };

  const handleDeleteSetCancel = () => {
    closeDeleteSetModal();
    setSetToDelete(null);
  };

  useEffect(() => {
    if (instrumentTypeList.length === 0) {
      fetchInstrumentTypeList();
    }
    fetchInstrumentSetsWithLoading();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-10">
      <AvailabilityToggle />

      <div className="mb-6 flex flex-col gap-2">
        <h1 className="md:text-4xl text-2xl font-bold text-slate-800">{t('instruments:page.title')}</h1>
        <p className="text-gray-600">{t('instruments:page.subtitle')}</p>
      </div>

      <SeparatorLine />

      {/* Instruments Section - Now isolated and optimized */}
      <InstrumentsSection 
        onOpenCreateModal={openCreateModal}
        isCreatingInstrument={isCreatingInstrument}
      />

      {/* Instrument Sets Section */}
      <div className="mt-12">
        <SeparatorLine />

        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col gap-1">
            <h2 className="md:font-xl font-lg font-medium">{t('instruments:page.sets.title')}</h2>
            <p className="text-gray-600">{t('instruments:page.sets.description')}</p>
          </div>
          <div className="flex gap-2">
            {isMusicProjectOwner(user!, user?.music_project?.find((project) => project.id === musicProjectId)?.id!) && (
              <button
                className="bg-purple-300 rounded-full p-2 px-4 font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
                onClick={openCreateSetModal}
                disabled={isCreatingSet}
              >
                {t('instruments:page.sets.createButton')}
              </button>
            )}
            <button
              className="bg-gray-200 rounded-full p-2 px-4 font-medium text-gray-700 hover:bg-gray-300 transition"
              onClick={fetchInstrumentSetsWithLoading}
              disabled={loadingSets}
              title={t('instruments:page.sets.refreshTitle')}
            >
              {t('instruments:page.sets.refresh')}
            </button>
          </div>
        </div>

        {/* Instrument Sets Loading/Display */}
        <div className="min-h-[200px] flex items-center justify-center w-full">
          {loadingSets ? (
            <div className="flex flex-col items-center justify-center w-full py-12">
              <span className="relative flex h-12 w-12 mb-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-12 w-12 bg-purple-300"></span>
              </span>
              <span className="text-gray-500 text-sm mt-2">{t('instruments:page.sets.loading')}</span>
            </div>
          ) : (
            instrumentSets.length > 0 ? (
              <div className="w-full space-y-6">
                {instrumentSets.map((instrumentSet) => (
                  <div key={instrumentSet.id} className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">{instrumentSet.instrument_set_name}</h3>
                      <div className="flex gap-2">
                        {isMusicProjectOwner(user!, user?.music_project?.find((project) => project.id === musicProjectId)?.id!) && (
                          <>
                            <button
                              className="bg-blue-300 rounded-full p-2 px-4 font-medium text-sm disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-400 transition"
                              onClick={() => openAddToSetModalWithSet(instrumentSet)}
                              disabled={isAddingToSet}
                            >
                              {t('instruments:page.sets.card.addInstrument')}
                            </button>
                            <button
                              className="bg-red-500 hover:bg-red-600 text-white rounded-full p-2 px-4 font-medium text-sm disabled:bg-gray-300 disabled:cursor-not-allowed transition"
                              onClick={() => handleDeleteSetClick(instrumentSet)}
                              disabled={isDeletingSet}
                              title={t('instruments:page.sets.card.delete')}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="inline-block mr-1">
                                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                              </svg>
                              {t('instruments:page.sets.card.delete')}
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Instruments table for this set */}
                    {instrumentSet.instruments && instrumentSet.instruments.length > 0 ? (
                      <InstrumentSetTable
                        headers={[
                          t('instruments:page.sets.card.headers.instrument'),
                          t('instruments:page.sets.card.headers.quantity'),
                          t('instruments:page.sets.card.headers.price')
                        ]}
                        setId={instrumentSet.id}
                        data={instrumentSet}
                        totalCount={instrumentSet.instruments!.length}
                      />
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <p>{t('instruments:page.sets.card.noInstruments')}</p>
                        <p className="text-sm">{t('instruments:page.sets.card.noInstrumentsHint')}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="font-medium text-slate-700 text-lg">{t('instruments:page.sets.empty.title')}</div>
                <p className="text-gray-500">{t('instruments:page.sets.empty.message')}</p>
              </div>
            )
          )}
        </div>

        {/* Modal for creating a new instrument */}
        <Modals.InfoModal
          title={t('instruments:page.instruments.modal.title')}
          isOpen={isCreateOpen}
          onClose={handleModalClose}
        >
          <p className="text-gray-600 mb-4">{t('instruments:page.instruments.modal.description')}</p>
          <form onSubmit={handleCreateSubmit} className="space-y-4 py-2">
            {/* Step 1: Select Instrument Type */}
            <Inputs.Select
              label={t('instruments:page.instruments.modal.typeLabel')}
              options={typeOptions}
              selectedValue={typeOptions.find(opt => opt.value === newInstrument.selected_type) || undefined}
              onSelectChange={handleTypeChange}
              disabled={isCreatingInstrument}
              required
            />

            {/* Step 2: Select Category (shown only after type is selected) */}
            {newInstrument.selected_type > 0 && (
              <Inputs.Select
                label={t('instruments:page.instruments.modal.categoryLabel')}
                options={categoryOptions}
                selectedValue={categoryOptions.find(opt => opt.value === newInstrument.selected_category) || undefined}
                onSelectChange={handleCategoryChange}
                disabled={isCreatingInstrument}
                required
              />
            )}

            {/* Step 3: Select Specific Instrument (shown only after category is selected) */}
            {newInstrument.selected_category > 0 && (
              <Inputs.Select
                label={t('instruments:page.instruments.modal.instrumentLabel')}
                options={filteredInstrumentOptions}
                selectedValue={filteredInstrumentOptions.find(opt => opt.value === newInstrument.instrument_id) || undefined}
                onSelectChange={handleInstrumentSelection}
                disabled={isCreatingInstrument}
                required
              />
            )}

            {/* Show brand/model/quantity/price fields only after instrument is selected */}
            {newInstrument.instrument_id > 0 && (
              <>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-blue-800">
                    ✓ Has seleccionado: <strong>{filteredInstrumentOptions.find(opt => opt.value === newInstrument.instrument_id)?.label}</strong>
                  </p>
                </div>

                <Inputs.Text
                  label={t('instruments:page.instruments.modal.brandLabel')}
                  name="brand"
                  value={newInstrument.brand}
                  onChange={e => handleInstrumentChange('brand', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                  disabled={isCreatingInstrument}
                  placeholder={t('instruments:page.instruments.modal.brandPlaceholder')}
                  required
                />
                <Inputs.Text
                  label={t('instruments:page.instruments.modal.modelLabel')}
                  name="model"
                  value={newInstrument.model}
                  onChange={e => handleInstrumentChange('model', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                  disabled={isCreatingInstrument}
                  placeholder={t('instruments:page.instruments.modal.modelPlaceholder')}
                  required
                />
                <Inputs.Text
                  label={t('instruments:page.instruments.modal.quantityLabel')}
                  name="quantity"
                  type="number"
                  min={1}
                  value={newInstrument.quantity}
                  onChange={e => handleInstrumentChange('quantity', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                  disabled={isCreatingInstrument}
                  placeholder={t('instruments:page.instruments.modal.quantityPlaceholder')}
                  required
                />
                <Inputs.Text
                  label={t('instruments:page.instruments.modal.priceLabel')}
                  name="price_per_instrument"
                  type="number"
                  step="0.01"
                  min={0}
                  value={newInstrument.price_per_instrument}
                  onChange={e => handleInstrumentChange('price_per_instrument', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                  disabled={isCreatingInstrument}
                  placeholder={t('instruments:page.instruments.modal.pricePlaceholder')}
                  required
                />
              </>
            )}

            {isCreatingInstrument && (
              <div className="flex items-center justify-center gap-2 py-4">
                <Spinner size="sm" />
                <span>{t('instruments:page.instruments.modal.creating')}</span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                className="bg-gray-200 rounded px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleModalClose}
                disabled={isCreatingInstrument}
              >
                {t('instruments:page.instruments.modal.cancel')}
              </button>
              <button
                type="submit"
                className="bg-teal-500 text-white rounded px-4 py-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                disabled={isCreatingInstrument}
              >
                {isCreatingInstrument ? t('instruments:page.instruments.modal.creating') : t('instruments:page.instruments.modal.create')}
              </button>
            </div>
          </form>
        </Modals.InfoModal>

        {/* Modal for creating a new instrument set */}
        <Modals.InfoModal
          title={t('instruments:page.sets.modalCreate.title')}
          isOpen={isCreateSetOpen}
          onClose={closeCreateSetModal}
        >
          <p className="text-gray-600">{t('instruments:page.sets.modalCreate.description')}</p>
          <form onSubmit={handleCreateSetSubmit} className="space-y-4 py-2">
            <Inputs.Text
              label={t('instruments:page.sets.modalCreate.nameLabel')}
              name="instrument_set_name"
              value={newInstrumentSet.instrument_set_name}
              onChange={e => handleSetChange('instrument_set_name', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
              disabled={isCreatingSet}
              required
              placeholder={t('instruments:page.sets.modalCreate.namePlaceholder')}
            />

            {isCreatingSet && (
              <div className="flex items-center justify-center gap-2 py-4">
                <Spinner size="sm" />
                <span>{t('instruments:page.sets.modalCreate.creating')}</span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                className="bg-gray-200 rounded px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={closeCreateSetModal}
                disabled={isCreatingSet}
              >
                {t('instruments:page.sets.modalCreate.cancel')}
              </button>
              <button
                type="submit"
                className="bg-purple-500 text-white rounded px-4 py-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                disabled={isCreatingSet}
              >
                {isCreatingSet ? t('instruments:page.sets.modalCreate.creating') : t('instruments:page.sets.modalCreate.create')}
              </button>
            </div>
          </form>
        </Modals.InfoModal>

        {/* Modal for adding instrument to set */}
        <Modals.InfoModal
          title={`${t('instruments:page.sets.modalAdd.title')}: ${selectedSetForAdding?.instrument_set_name || ''}`}
          isOpen={isAddToSetOpen}
          onClose={closeAddToSetModal}
        >
          <p className="text-gray-600">{t('instruments:page.sets.modalAdd.description')}</p>
          <form onSubmit={handleAddToSetSubmit} className="space-y-4 py-2">
            <Inputs.Select
              label={t('instruments:page.sets.modalAdd.instrumentLabel')}
              options={(instruments || []).map(inst => {
                const available = getAvailableQuantity(inst.id);
                return {
                  value: inst.id,
                  label: `${inst.instrument?.description || 'N/A'} - ${inst.brand || 'N/A'} ${inst.model || ''} (${t('instruments:page.sets.modalAdd.available')}: ${available}/${inst.quantity})`
                };
              })}
              selectedValue={instruments.find(inst => inst.id === addToSetData.instrument) ? {
                value: addToSetData.instrument,
                label: `${instruments.find(inst => inst.id === addToSetData.instrument)?.instrument?.description || 'N/A'}`
              } : undefined}
              onSelectChange={(option) => handleAddToSetChange('instrument', option.value as number)}
              disabled={isAddingToSet}
              required
            />
            
            {addToSetData.instrument > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  <strong>{t('instruments:page.sets.modalAdd.availableInfo')}:</strong> {getAvailableQuantity(addToSetData.instrument)} {t('instruments:page.sets.modalAdd.unitsAvailable')}
                </p>
              </div>
            )}

            <Inputs.Text
              label={t('instruments:page.sets.modalAdd.quantityLabel')}
              name="quantity"
              type="number"
              min={1}
              max={getMaxAllowableQuantity()}
              value={addToSetData.quantity}
              onChange={e => handleAddToSetChange('quantity', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
              disabled={isAddingToSet || !addToSetData.instrument}
              required
            />
            
            {addToSetData.quantity && parseInt(addToSetData.quantity) > getMaxAllowableQuantity() && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-sm text-red-800">
                  <strong>{t('instruments:page.sets.modalAdd.warning')}:</strong> {t('instruments:page.sets.modalAdd.quantityExceeded', { available: getMaxAllowableQuantity() })}
                </p>
              </div>
            )}

            {isAddingToSet && (
              <div className="flex items-center justify-center gap-2 py-4">
                <Spinner size="sm" />
                <span>{t('instruments:page.sets.modalAdd.addingProgress')}</span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                className="bg-gray-200 rounded px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={closeAddToSetModal}
                disabled={isAddingToSet}
              >
                {t('instruments:page.sets.modalAdd.cancel')}
              </button>
              <button
                type="submit"
                className="bg-blue-500 text-white rounded px-4 py-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                disabled={isAddingToSet}
              >
                {isAddingToSet ? t('instruments:page.sets.modalAdd.adding') : t('instruments:page.sets.modalAdd.add')}
              </button>
            </div>
          </form>
        </Modals.InfoModal>

        {/* Modal for deleting instrument set */}
        <Modals.InfoModal
          title={t('instruments:page.sets.modalDelete.title')}
          isOpen={isDeleteSetOpen}
          onClose={handleDeleteSetCancel}
          style="!max-w-[90%] md:!max-w-[500px]"
        >
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {t('instruments:page.sets.modalDelete.message')}
              </h3>
              <p className="text-sm text-gray-500 mb-2">
                {t('instruments:page.sets.modalDelete.warning')}
              </p>
              {setToDelete && (
                <div className="bg-gray-50 rounded-lg p-4 mt-4">
                  <p className="text-sm font-medium text-gray-900 mb-2">
                    {t('instruments:page.sets.modalDelete.setToDelete')}: <strong>{setToDelete.instrument_set_name}</strong>
                  </p>
                  {setToDelete.instruments && setToDelete.instruments.length > 0 && (
                    <p className="text-xs text-gray-600">
                      {t('instruments:page.sets.modalDelete.containsInstruments', { count: setToDelete.instruments.length })}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                className="bg-gray-200 text-gray-700 hover:bg-gray-300 rounded px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
                onClick={handleDeleteSetCancel}
                disabled={isDeletingSet}
              >
                {t('instruments:page.sets.modalDelete.cancel')}
              </button>

              <button
                className="bg-red-600 hover:bg-red-700 text-white rounded px-4 py-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                onClick={handleDeleteSetConfirm}
                disabled={isDeletingSet}
              >
                {isDeletingSet ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {t('instruments:page.sets.modalDelete.deleting')}
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="inline-block mr-1">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                    {t('instruments:page.sets.modalDelete.delete')}
                  </>
                )}
              </button>
            </div>
          </div>
        </Modals.InfoModal>
      </div>
    </div>
  )
}

export default Instruments;

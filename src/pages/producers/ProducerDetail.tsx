import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { MetierBadge } from '@/components/ui/MetierBadge';
import { MonoValue } from '@/components/ui/MonoValue';
import { ProvenancePill } from '@/components/ui/ProvenancePill';
import { CompletenessScore } from '@/components/ui/CompletenessScore';
import { producersDB } from '@/data/producersDb';
import { Avatar } from '@/components/ui/Avatar';
import { AlertInline } from '@/components/ui/AlertInline';
import { ChevronLeft, Edit, Map as MapIcon, FileStack, History, User, Phone, Users, AlertTriangle, GitPullRequest } from 'lucide-react';
import { MapContainer, TileLayer, Polygon } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function ProducerDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  if (!id) return <div>Invalid ID</div>;
  
  const producer = producersDB.getById(id);

  if (!producer) {
    return (
      <div className="p-8 flex flex-col gap-4 text-center items-center justify-center h-full">
        <div className="text-xl font-bold">Producteur introuvable</div>
        <Button onClick={() => navigate('/admin/producers')}>Retour à la liste</Button>
      </div>
    );
  }

  // Calculate age
  const currentYear = new Date().getFullYear();
  const age = producer.birthYear ? currentYear - producer.birthYear : null;
  const isUnderage = age !== null && age < 18;

  return (
    <div className="flex flex-col h-full bg-[var(--color-surface-1)]">
      {/* Top Header */}
      <div className="p-6 shrink-0 bg-[var(--color-surface-0)] border-b border-[var(--color-border)] shadow-sm">
        <div className="flex items-center gap-2 mb-4 text-sm text-[var(--color-ink-400)]">
          <button onClick={() => navigate('/admin/producers')} className="hover:text-[var(--color-ink-900)] flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> Retour à la liste
          </button>
        </div>
        
        <div className="flex justify-between items-start">
          <div className="flex gap-4 items-center">
            <Avatar 
              src={producer.photoUrl} 
              initials={`${producer.firstName[0]}${producer.lastName[0]}`} 
              size="lg" 
            />
            <div>
              <h1 className="text-2xl font-bold text-[var(--color-ink-900)] mb-1 flex items-center gap-3">
                {producer.lastName} {producer.firstName}
                <MetierBadge status={producer.status} />
                <StatusBadge status={producer.dataStatus} />
              </h1>
              <div className="flex items-center gap-3 text-sm text-[var(--color-ink-700)]">
                <MonoValue className="bg-[var(--color-surface-2)] px-2 py-0.5 rounded border border-[var(--color-border)]" title="Copier l'ID SCINPA">{producer.scinpaId}</MonoValue>
                {producer.cccId && <MonoValue className="text-xs" title="Copier l'ID CCC">CCC: {producer.cccId}</MonoValue>}
                <span>•</span>
                <span>{producer.village} ({producer.section})</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            {/* PCA mode simulation hook could be used here to hide the button */}
            <Button variant="ghost" onClick={() => navigate(`/admin/producers/${producer.id}/edit`)}>
              <Edit className="w-4 h-4" /> Modifier
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 relative">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          
          {/* Staging Warning */}
          {producer.hasStaging && (
            <AlertInline
              variant="info"
              title="Une proposition est en attente de validation"
              className="bg-indigo-50 border-indigo-200"
            >
              <div className="flex items-center justify-between">
                <span className="text-indigo-800">Des modifications ont été collectées sur le terrain et sont en file d'attente.</span>
                <Button onClick={() => navigate('/admin/validation')} variant="secondary" className="bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50 shrink-0">
                  Voir la file
                </Button>
              </div>
            </AlertInline>
          )}
          
          {/* Metadata Bar */}
          <div className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-4 flex items-center justify-between text-sm shadow-sm">
            <div className="flex items-center gap-4">
              <span className="text-[var(--color-ink-700)] font-semibold">Qualité de la fiche :</span>
              <CompletenessScore score={producer.completeness} className="w-48" />
              {producer.completeness < 100 && (
                <button className="text-xs text-[var(--color-brand-700)] hover:underline ml-2">Voir les champs manquants</button>
              )}
            </div>
            {producer.history && producer.history.length > 0 && (
               <ProvenancePill author={producer.history[0].author} date={producer.history[0].date} device={producer.history[0].device} />
            )}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Main Info */}
            <div className="col-span-2 flex flex-col gap-6">
              
              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--color-border)] pb-3"><User className="w-5 h-5 text-[var(--color-ink-400)]" /> Identité</h2>
                <dl className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                  <div>
                    <dt className="text-[var(--color-ink-400)] font-semibold mb-1">Genre</dt>
                    <dd>{producer.gender === 'M' ? 'Homme' : producer.gender === 'F' ? 'Femme' : 'Autre'}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-ink-400)] font-semibold mb-1">Âge (Année de naissance)</dt>
                    <dd className="flex items-center gap-2">
                       {age !== null ? `${age} ans (${producer.birthYear})` : 'Non spécifié'}
                       {isUnderage && <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded font-bold border border-red-200">Mineur</span>}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-ink-400)] font-semibold mb-1 flex items-center gap-1"><Phone className="w-3 h-3"/> Téléphone</dt>
                    <dd>{producer.phone ? <MonoValue>{producer.phone}</MonoValue> : 'Non spécifié'}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-ink-400)] font-semibold mb-1">Nationalité</dt>
                    <dd>{producer.nationality || 'Non spécifié'}</dd>
                  </div>
                </dl>
              </section>

              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-0 shadow-sm overflow-hidden">
                <div className="flex justify-between items-center p-6 pb-4 border-b border-[var(--color-border)]">
                  <h2 className="text-lg font-bold flex items-center gap-2"><MapIcon className="w-5 h-5 text-[var(--color-ink-400)]" /> Parcelles Rattachées</h2>
                  <span className="bg-[var(--color-surface-2)] text-[var(--color-ink-700)] px-2 py-0.5 rounded text-xs font-bold border border-[var(--color-border)]">{producer.parcelles?.length || producer.parcellesCount || 0}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-6 border-r border-[var(--color-border)]">
                    {(!producer.parcelles || producer.parcelles.length === 0) ? (
                      <div className="text-center py-6 text-[var(--color-ink-400)] border border-dashed border-[var(--color-border)] rounded">Aucune parcelle</div>
                    ) : (
                      <div className="space-y-3">
                        {producer.parcelles.map(parcelle => (
                          <div key={parcelle.id} className="flex justify-between items-center border border-[var(--color-border)] p-3 rounded hover:bg-[var(--color-surface-1)] cursor-pointer transition-colors group">
                            <div className="flex items-center gap-3">
                              <MapIcon className="w-5 h-5 text-[var(--color-brand-500)] group-hover:scale-110 transition-transform" />
                              <div>
                                <div className="font-bold text-sm flex items-center gap-2">
                                  {parcelle.name}
                                  <StatusBadge status={parcelle.status} className="scale-90 origin-left" />
                                </div>
                                <div className="text-xs text-[var(--color-ink-400)] mt-0.5">{parcelle.culture}</div>
                              </div>
                            </div>
                            <MonoValue className="text-sm font-bold text-[var(--color-ink-900)]">{parcelle.area.toFixed(2)} ha</MonoValue>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 pt-4 border-t border-[var(--color-border)] text-right">
                      <Button variant="ghost" className="text-sm" onClick={() => navigate('/admin/parcelles')}><MapIcon className="w-4 h-4" /> Voir sur la carte globale</Button>
                    </div>
                  </div>
                  <div className="h-48 md:h-auto bg-[#e5e5e5] relative z-0">
                    <MapContainer center={[5.929, -4.214]} zoom={15} style={{ height: '100%', width: '100%', zIndex: 0 }} zoomControl={false}>
                      <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />
                      <Polygon 
                        positions={[[5.928, -4.215], [5.929, -4.215], [5.929, -4.213], [5.928, -4.213]]} 
                        pathOptions={{ color: '#15803D', fillColor: '#15803D', fillOpacity: 0.5 }} 
                      />
                    </MapContainer>
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded shadow-sm z-[1000] border border-white/20 text-slate-800">
                      Aperçu Satellitaire
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4 border-b border-[var(--color-border)] pb-3">
                  <h2 className="text-lg font-bold flex items-center gap-2"><Users className="w-5 h-5 text-[var(--color-ink-400)]" /> Ménage</h2>
                  <span className="bg-[var(--color-surface-2)] text-[var(--color-ink-700)] px-2 py-0.5 rounded text-xs font-bold border border-[var(--color-border)]">{(producer.household || []).length} pers.</span>
                </div>
                {(!producer.household || producer.household.length === 0) ? (
                  <div className="text-center py-6 text-[var(--color-ink-400)] border border-dashed border-[var(--color-border)] rounded text-sm">
                    Aucun membre du ménage déclaré
                  </div>
                ) : (
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="text-xs text-[var(--color-ink-400)] uppercase tracking-wider">
                      <tr>
                        <th className="pb-2 font-medium">Nom complet</th>
                        <th className="pb-2 font-medium">Âge</th>
                        <th className="pb-2 font-medium">Lien de parenté</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-surface-2)]">
                      {producer.household.map(member => (
                        <tr key={member.id}>
                          <td className="py-2 font-medium text-[var(--color-ink-900)]">{member.name}</td>
                          <td className="py-2 text-[var(--color-ink-700)]">{member.age} ans</td>
                          <td className="py-2 text-[var(--color-ink-700)]">{member.relationship}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>

            </div>

            {/* Side Info */}
            <div className="col-span-1 flex flex-col gap-6">
              
              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
                <h2 className="text-lg font-bold mb-4 border-b border-[var(--color-border)] pb-3">Certifications</h2>
                {(!producer.certifications || producer.certifications.length === 0) ? (
                  <div className="text-sm text-[var(--color-ink-400)]">Aucune certification</div>
                ) : (
                  <div className="flex flex-col gap-3">
                     {producer.certifications.map((cert, idx) => (
                       <div key={idx} className="border border-indigo-100 bg-indigo-50/50 rounded-lg p-3">
                         <div className="font-bold text-sm text-indigo-900 mb-1">{cert.type}</div>
                         <div className="text-xs text-indigo-700 flex justify-between">
                            {cert.number ? <MonoValue className="!bg-transparent !p-0 !border-0">{cert.number}</MonoValue> : <span>N/A</span>}
                            {cert.validUntil ? <span>Exp: {cert.validUntil}</span> : null}
                         </div>
                       </div>
                     ))}
                  </div>
                )}
              </section>

              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--color-border)] pb-3"><FileStack className="w-5 h-5 text-[var(--color-ink-400)]" /> Historique Surveys</h2>
                {(!producer.surveys || producer.surveys.length === 0) ? (
                  <div className="text-sm text-[var(--color-ink-400)]">Aucune participation</div>
                ) : (
                  <div className="space-y-4">
                     {producer.surveys.map(survey => (
                        <div key={survey.id} className="text-sm">
                           <div className="font-semibold text-[var(--color-ink-900)]">{survey.missionName}</div>
                           <div className="flex items-center justify-between mt-1">
                              <span className="text-xs text-[var(--color-ink-400)]">{survey.date}</span>
                              <StatusBadge status={survey.status} className="scale-90 origin-right" />
                           </div>
                        </div>
                     ))}
                  </div>
                )}
              </section>

              <section className="bg-[var(--color-surface-0)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 shadow-sm">
                 <h2 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-[var(--color-border)] pb-3"><History className="w-5 h-5 text-[var(--color-ink-400)]" /> Modifications</h2>
                 {(!producer.history || producer.history.length === 0) ? (
                   <div className="text-sm text-[var(--color-ink-400)]">Aucun historique</div>
                 ) : (
                   <div className="relative pl-3 border-l-2 border-[var(--color-surface-2)] space-y-6">
                      {producer.history.map((hist, idx) => (
                        <div key={hist.id} className="relative">
                          <div className={`absolute -left-[18px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ${idx === 0 ? 'bg-[var(--color-brand-500)]' : 'bg-[var(--color-surface-2)]'}`} />
                          <div className="text-sm font-bold text-[var(--color-ink-900)] mb-1">
                            {Object.keys(hist.changes).join(', ')}
                          </div>
                          
                          {/* Display specific changes if any */}
                          {Object.entries(hist.changes).map(([field, vals]) => {
                             if (vals.old !== '' && vals.new !== '') {
                                return (
                                  <div key={field} className="text-xs mt-1 mb-2 bg-[var(--color-surface-1)] p-2 rounded border border-[var(--color-border)]">
                                    <div className="line-through text-red-700/70">{vals.old}</div>
                                    <div className="text-green-700 font-medium mt-0.5">{vals.new}</div>
                                  </div>
                                );
                             }
                             return null;
                          })}
                          
                          <div className="mt-2 text-xs">
                            <ProvenancePill author={hist.author} date={hist.date} device={hist.device} />
                          </div>
                          {idx === 0 && ( /* Usually only latest can be rolled back */
                            <button className="text-xs font-semibold text-[var(--color-brand-700)] mt-2 hover:underline">Annuler cette modification (Rollback)</button>
                          )}
                        </div>
                      ))}
                   </div>
                 )}
              </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

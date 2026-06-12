import { Producer } from '@/types';

class ProducersDB {
  private producers: Producer[] = [
    {
      id: 'uuid-1',
      scinpaId: 'PRD-7482-1A',
      cccId: 'CCC-999-123',
      firstName: 'Kouassi Konan',
      lastName: 'Jean',
      gender: 'M',
      birthYear: 1980,
      nationality: 'Ivoirienne',
      phone: '+225 0102030405',
      village: 'Agboville',
      section: 'Section Centre',
      status: 'Actif',
      dataStatus: 'validated',
      completeness: 85,
      lastModified: '2026-06-12 08:30',
      parcellesCount: 2,
      certifications: [{ type: 'Fairtrade', validUntil: '2027-12-31' }],
      hasStaging: true,
      household: [
        { id: 'h1', name: 'Kouassi Affoue', age: 38, relationship: 'Conjoint(e)' },
        { id: 'h2', name: 'Kouassi Yao', age: 14, relationship: 'Enfant' }
      ],
      parcelles: [
        { id: 'p1', name: 'Parcelle 01', area: 2.4, culture: 'Cacao', status: 'validated' },
        { id: 'p2', name: 'Parcelle 02', area: 1.1, culture: 'Cacao', status: 'staged' }
      ],
      surveys: [
        { id: 's1', missionName: 'Recensement 2026', date: '2026-05-10', status: 'validated' }
      ],
      history: [
        { id: 'hist1', author: 'Agent Terrain 1', date: '2026-05-10 14:00', device: 'Tecno Spark 10', changes: { 'phone': { old: '+225 050505', new: '+225 0102030405' } } }
      ]
    },
    {
      id: 'uuid-2',
      scinpaId: 'PRD-9104-2B',
      firstName: 'Amani',
      lastName: 'Yao',
      gender: 'M',
      birthYear: 1975,
      nationality: 'Ivoirienne',
      phone: '+225 0707070707',
      village: 'Rubino',
      section: 'Section Nord',
      status: 'Actif',
      dataStatus: 'staged',
      completeness: 100,
      lastModified: '2026-06-11 14:15',
      parcellesCount: 1,
      certifications: [{ type: 'Rainforest Alliance', number: 'RA-444' }, { type: 'Fairtrade' }],
      parcelles: [
        { id: 'p3', name: 'Parcelle 01', area: 3.0, culture: 'Cacao', status: 'validated' }
      ],
      history: []
    },
    {
      id: 'uuid-3',
      scinpaId: 'PRD-3321-9C',
      firstName: 'Touré',
      lastName: 'Mariam',
      gender: 'F',
      birthYear: 1990,
      phone: '+225 0505050505',
      village: 'Céchi',
      section: 'Section Est',
      status: 'Inactif',
      dataStatus: 'conflict',
      completeness: 60,
      lastModified: '2026-06-11 09:00',
      parcellesCount: 3,
      certifications: [],
    },
  ];

  getAll(): Producer[] {
    return [...this.producers];
  }

  getById(id: string): Producer | undefined {
    return this.producers.find((p) => p.id === id || p.scinpaId === id);
  }

  create(producer: Omit<Producer, 'id' | 'scinpaId' | 'dataStatus' | 'completeness' | 'lastModified' | 'parcellesCount'>): Producer {
    const newId = `uuid-${Date.now()}`;
    const newScinpaId = `PRD-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(2,4).toUpperCase()}`;
    
    const newProducer: Producer = {
      ...producer,
      id: newId,
      scinpaId: newScinpaId,
      dataStatus: 'staged', // By default, new fields go to staged based on rules, but for direct admin back-office, it could be validated. Let's assume direct admin creation is 'validated'.
      completeness: 90, // mock
      lastModified: new Date().toISOString().split('T')[0] + ' 12:00',
      parcellesCount: 0,
      certifications: producer.certifications || [],
      history: [{
        id: `h-${Date.now()}`,
        author: 'Session UI',
        date: new Date().toISOString().split('T')[0] + ' 12:00',
        device: 'Back-office',
        changes: { 'Creation': { old: '', new: 'Fiche créée' } }
      }]
    };
    this.producers.unshift(newProducer);
    return newProducer;
  }

  update(id: string, updates: Partial<Producer>): Producer | undefined {
    const idx = this.producers.findIndex((p) => p.id === id);
    if (idx !== -1) {
      this.producers[idx] = { 
        ...this.producers[idx], 
        ...updates, 
        lastModified: new Date().toISOString().split('T')[0] + ' 12:00',
        history: [
          {
            id: `h-${Date.now()}`,
            author: 'Session UI',
            date: new Date().toISOString().split('T')[0] + ' 12:00',
            device: 'Back-office',
            changes: { 'Mise à jour': { old: '...', new: 'Données modifiées' } }
          },
          ...(this.producers[idx].history || [])
        ]
      };
      return this.producers[idx];
    }
    return undefined;
  }
}

export const producersDB = new ProducersDB();

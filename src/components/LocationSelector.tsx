import { useEffect, useState } from 'react';

export const BRAZIL_STATES = [
  { uf: 'AC', name: 'Acre' },
  { uf: 'AL', name: 'Alagoas' },
  { uf: 'AP', name: 'Amapá' },
  { uf: 'AM', name: 'Amazonas' },
  { uf: 'BA', name: 'Bahia' },
  { uf: 'CE', name: 'Ceará' },
  { uf: 'DF', name: 'Distrito Federal' },
  { uf: 'ES', name: 'Espírito Santo' },
  { uf: 'GO', name: 'Goiás' },
  { uf: 'MA', name: 'Maranhão' },
  { uf: 'MT', name: 'Mato Grosso' },
  { uf: 'MS', name: 'Mato Grosso do Sul' },
  { uf: 'MG', name: 'Minas Gerais' },
  { uf: 'PA', name: 'Pará' },
  { uf: 'PB', name: 'Paraíba' },
  { uf: 'PR', name: 'Paraná' },
  { uf: 'PE', name: 'Pernambuco' },
  { uf: 'PI', name: 'Piauí' },
  { uf: 'RJ', name: 'Rio de Janeiro' },
  { uf: 'RN', name: 'Rio Grande do Norte' },
  { uf: 'RS', name: 'Rio Grande do Sul' },
  { uf: 'RO', name: 'Rondônia' },
  { uf: 'RR', name: 'Roraima' },
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'SP', name: 'São Paulo' },
  { uf: 'SE', name: 'Sergipe' },
  { uf: 'TO', name: 'Tocantins' },
] as const;

const DF_REGIONS = [
  'Brasília (Plano Piloto)',
  'Águas Claras',
  'Asa Norte',
  'Asa Sul',
  'Ceilândia',
  'Gama',
  'Guará',
  'Jardim Botânico',
  'Lago Norte',
  'Lago Sul',
  'Núcleo Bandeirante',
  'Park Way',
  'Planaltina',
  'Recanto das Emas',
  'Samambaia',
  'Santa Maria',
  'Sobradinho',
  'Sudoeste / Octogonal',
  'Taguatinga',
  'Vicente Pires',
  'Outra região do DF',
];

const FALLBACK_CAPITALS: Record<string, string[]> = {
  AC: ['Rio Branco'],
  AL: ['Maceió'],
  AP: ['Macapá'],
  AM: ['Manaus'],
  BA: ['Salvador', 'Feira de Santana', 'Vitória da Conquista'],
  CE: ['Fortaleza', 'Juazeiro do Norte', 'Sobral'],
  DF: DF_REGIONS,
  ES: ['Vitória', 'Vila Velha', 'Serra', 'Cariacica'],
  GO: ['Goiânia', 'Anápolis', 'Aparecida de Goiânia', 'Valparaíso de Goiás', 'Luziânia', 'Águas Lindas de Goiás'],
  MA: ['São Luís', 'Imperatriz'],
  MT: ['Cuiabá', 'Várzea Grande', 'Rondonópolis'],
  MS: ['Campo Grande', 'Dourados'],
  MG: ['Belo Horizonte', 'Uberlândia', 'Contagem', 'Juiz de Fora', 'Betim'],
  PA: ['Belém', 'Ananindeua', 'Santarém'],
  PB: ['João Pessoa', 'Campina Grande'],
  PR: ['Curitiba', 'Londrina', 'Maringá', 'Ponta Grossa'],
  PE: ['Recife', 'Olinda', 'Jaboatão dos Guararapes', 'Caruaru'],
  PI: ['Teresina', 'Parnaíba'],
  RJ: ['Rio de Janeiro', 'Niterói', 'Duque de Caxias', 'Nova Iguaçu', 'São Gonçalo'],
  RN: ['Natal', 'Mossoró'],
  RS: ['Porto Alegre', 'Caxias do Sul', 'Canoas', 'Pelotas'],
  RO: ['Porto Velho', 'Ji-Paraná'],
  RR: ['Boa Vista'],
  SC: ['Florianópolis', 'Joinville', 'Blumenau', 'São José'],
  SP: ['São Paulo', 'Campinas', 'Guarulhos', 'São Bernardo do Campo', 'Santo André', 'Santos', 'Ribeirão Preto', 'Sorocaba'],
  SE: ['Aracaju'],
  TO: ['Palmas', 'Araguaína'],
};

const ibgeCache: Record<string, string[]> = {
  DF: DF_REGIONS,
};

interface LocationSelectorProps {
  uf: string;
  city: string;
  onChange: (uf: string, city: string) => void;
}

export function LocationSelector({ uf, city, onChange }: LocationSelectorProps) {
  const [cities, setCities] = useState<string[]>(ibgeCache[uf] || FALLBACK_CAPITALS[uf] || []);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!uf) return;
    if (ibgeCache[uf]) {
      const list = ibgeCache[uf];
      setCities(list);
      if (!list.includes(city)) {
        onChange(uf, list[0] || '');
      }
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: { nome: string }[]) => {
        if (cancelled) return;
        const names = data.map((item) => item.nome);
        ibgeCache[uf] = names;
        setCities(names);
        const preferred = FALLBACK_CAPITALS[uf]?.[0];
        const nextCity = names.includes(city) ? city : preferred && names.includes(preferred) ? preferred : names[0] || '';
        onChange(uf, nextCity);
      })
      .catch(() => {
        if (cancelled) return;
        const fallback = FALLBACK_CAPITALS[uf] || [];
        setCities(fallback);
        if (!fallback.includes(city)) {
          onChange(uf, fallback[0] || '');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [uf]);

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
          Estado (UF) *
        </label>
        <select
          value={uf}
          onChange={(e) => {
            const nextUf = e.target.value;
            const cached = ibgeCache[nextUf] || FALLBACK_CAPITALS[nextUf] || [];
            onChange(nextUf, cached[0] || '');
          }}
          className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm bg-white"
        >
          {BRAZIL_STATES.map((st) => (
            <option key={st.uf} value={st.uf}>
              {st.uf} — {st.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C394C] mb-1.5">
          {uf === 'DF' ? 'Cidade / Região Administrativa *' : 'Cidade *'}
        </label>
        <select
          value={city}
          disabled={loading}
          onChange={(e) => onChange(uf, e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-[#CCCCCC] focus:border-[#0B1E2D] focus:outline-none text-sm bg-white disabled:opacity-60"
        >
          {loading ? (
            <option value="">Carregando cidades...</option>
          ) : (
            cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))
          )}
        </select>
      </div>
    </div>
  );
}

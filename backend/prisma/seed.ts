import { PrismaClient, Complexidade, SlaType, ProjectStatus, MacroStepStatus, TapStatus, Role } from '@prisma/client'

const prisma = new PrismaClient()

function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

// Etapas do cronograma macro geral (Planejamento → 8 fases)
const GLOBAL_MACRO_STEPS = [
  { nome: 'Projetos',      duracaoDias: 90  },
  { nome: 'Regulatórios',  duracaoDias: 60  },
  { nome: 'Suprimentos',   duracaoDias: 45  },
  { nome: 'Obras',         duracaoDias: 180 },
  { nome: 'Instalações',   duracaoDias: 60  },
  { nome: 'TI',            duracaoDias: 30  },
  { nome: 'Checklist',     duracaoDias: 15  },
  { nome: 'Entrega',       duracaoDias: 10  },
]

// Etapas da área Projetos
const AREA_PROJETOS_STEPS = [
  { nome: 'Estudo Preliminar',     duracaoDias: 45 },
  { nome: 'TAP',                   duracaoDias: 1  },
  { nome: 'Elaboração de Projetos', duracaoDias: 90 },
]

function buildGlobalMacroSteps(projectId: string, responsavelId: string, dataInicio: Date, projectStatus: ProjectStatus) {
  const steps = []
  let current = new Date(dataInicio)

  for (let i = 0; i < GLOBAL_MACRO_STEPS.length; i++) {
    const step = GLOBAL_MACRO_STEPS[i]
    const fim = addDays(current, step.duracaoDias)

    let status: MacroStepStatus = 'NAO_INICIADO'
    let percentual = 0

    if (projectStatus === 'EM_OBRAS' || projectStatus === 'CONCLUIDO') {
      status = i === 0 ? 'CONCLUIDO' : i === 1 ? 'CONCLUIDO' : i === 2 ? 'EM_ANDAMENTO' : 'NAO_INICIADO'
      percentual = i === 0 ? 100 : i === 1 ? 100 : i === 2 ? 60 : 0
    } else if (projectStatus === 'EM_PROJETOS') {
      status = i === 0 ? 'EM_ANDAMENTO' : 'NAO_INICIADO'
      percentual = i === 0 ? 40 : 0
    }

    steps.push({
      projectId,
      responsavelId,
      nome: step.nome,
      ordem: i + 1,
      duracaoDias: step.duracaoDias,
      dataInicio: new Date(current),
      dataFim: fim,
      status,
      percentual,
    })

    current = new Date(fim)
  }

  return steps
}

function buildAreaProjetosSteps(projectId: string, projectAreaId: string, responsavelId: string, dataInicio: Date, projectStatus: ProjectStatus) {
  const steps = []
  let current = new Date(dataInicio)

  for (let i = 0; i < AREA_PROJETOS_STEPS.length; i++) {
    const step = AREA_PROJETOS_STEPS[i]
    const fim = addDays(current, step.duracaoDias)

    let status: MacroStepStatus = 'NAO_INICIADO'
    let percentual = 0

    if (projectStatus === 'EM_OBRAS' || projectStatus === 'CONCLUIDO') {
      status = 'CONCLUIDO'
      percentual = 100
    } else if (projectStatus === 'EM_PROJETOS') {
      status = i === 0 ? 'CONCLUIDO' : i === 1 ? 'CONCLUIDO' : 'EM_ANDAMENTO'
      percentual = i === 0 ? 100 : i === 1 ? 100 : 35
    }

    steps.push({
      projectId,
      projectAreaId,
      responsavelId,
      nome: step.nome,
      ordem: i + 1,
      duracaoDias: step.duracaoDias,
      dataInicio: new Date(current),
      dataFim: fim,
      status,
      percentual,
    })

    current = new Date(fim)
  }

  return steps
}

async function main() {
  console.log('🌱 Iniciando seed...')

  // ─── Limpa dados existentes (ordem respeita FK) ───
  await prisma.measurementItem.deleteMany()
  await prisma.photoReport.deleteMany()
  await prisma.measurement.deleteMany()
  await prisma.baseline.deleteMany()
  await prisma.wBSItem.deleteMany()
  await prisma.wBS.deleteMany()
  await prisma.macroStep.deleteMany()
  await prisma.projectArea.deleteMany()
  await prisma.project.deleteMany()
  await prisma.supplier.deleteMany()
  await prisma.user.deleteMany()

  // ─── Usuários ───
  const planejador = await prisma.user.create({
    data: { nome: 'Carlos Ferreira', email: 'carlos.ferreira@sirio.com.br', role: Role.PLANEJADOR },
  })
  const marcos = await prisma.user.create({
    data: { nome: 'Marcos Costa', email: 'marcos.costa@sirio.com.br', role: Role.COORDENADOR },
  })
  const ana = await prisma.user.create({
    data: { nome: 'Ana Souza', email: 'ana.souza@sirio.com.br', role: Role.COORDENADOR },
  })
  const pedro = await prisma.user.create({
    data: { nome: 'Pedro Lima', email: 'pedro.lima@sirio.com.br', role: Role.ENGENHEIRO },
  })
  const carla = await prisma.user.create({
    data: { nome: 'Carla Mendes', email: 'carla.mendes@sirio.com.br', role: Role.COORDENADOR },
  })
  const bruno = await prisma.user.create({
    data: { nome: 'Bruno Lima', email: 'bruno.lima@sirio.com.br', role: Role.ENGENHEIRO },
  })

  console.log(`✅ Usuários criados: 6`)

  // ─── Projetos ───
  type ProjectSeed = {
    numero: string; nome: string; unidade: string; centroCusto: string;
    capexClass: string; glpi?: string; complexidade: Complexidade; slaType: SlaType;
    status: ProjectStatus; dataInicio: Date; dataFimPrevista: Date;
    responsavelSeed?: typeof marcos;
    tapStatus?: TapStatus;
  }

  const projectsData: ProjectSeed[] = [
    // ── PLANEJAMENTO (aguardando aceite em Projetos) ──────────────────
    {
      numero: 'PRJ-2025-001', nome: 'Reforma UTI Adulto – Torre Norte',
      unidade: 'Hospital Itaim', centroCusto: 'CC-ITAIM-01',
      capexClass: 'Obra Civil', glpi: 'GLPI-2025-001',
      complexidade: Complexidade.ALTA, slaType: SlaType.PADRAO,
      status: ProjectStatus.PLANEJAMENTO,
      dataInicio: new Date('2025-01-12'), dataFimPrevista: new Date('2026-05-17'),
    },
    {
      numero: 'PRJ-2025-002', nome: 'Ampliação Centro Cirúrgico',
      unidade: 'Hospital Itaim', centroCusto: 'CC-ITAIM-02',
      capexClass: 'Obra Civil', glpi: 'GLPI-2025-002',
      complexidade: Complexidade.ALTA, slaType: SlaType.PADRAO,
      status: ProjectStatus.PLANEJAMENTO,
      dataInicio: new Date('2025-02-05'), dataFimPrevista: new Date('2026-06-10'),
    },
    {
      numero: 'PRJ-2025-003', nome: 'Adequação Instalações Elétricas',
      unidade: 'Hospital Itaim', centroCusto: 'CC-ITAIM-03',
      capexClass: 'Infraestrutura', glpi: 'GLPI-2025-003',
      complexidade: Complexidade.MEDIA, slaType: SlaType.PADRAO,
      status: ProjectStatus.PLANEJAMENTO,
      dataInicio: new Date('2025-02-20'), dataFimPrevista: new Date('2025-09-30'),
    },
    // ── EM_PROJETOS (assumidos, em desenvolvimento) ───────────────────
    {
      numero: 'PRJ-2025-004', nome: 'Reforma Enfermarias – Ala A',
      unidade: 'Unidade Paulista', centroCusto: 'CC-PAULISTA-01',
      capexClass: 'Obra Civil', glpi: 'GLPI-2025-004',
      complexidade: Complexidade.MEDIA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_PROJETOS,
      dataInicio: new Date('2025-03-01'), dataFimPrevista: new Date('2025-10-15'),
      responsavelSeed: carla, tapStatus: TapStatus.ENTREGUE,
    },
    {
      numero: 'PRJ-2025-005', nome: 'Substituição de Subestação Elétrica',
      unidade: 'Hospital Itaim', centroCusto: 'CC-ITAIM-04',
      capexClass: 'Infraestrutura', glpi: 'GLPI-2025-005',
      complexidade: Complexidade.ALTA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_PROJETOS,
      dataInicio: new Date('2025-03-15'), dataFimPrevista: new Date('2026-02-20'),
      responsavelSeed: marcos, tapStatus: TapStatus.PENDENTE,
    },
    {
      numero: 'PRJ-2025-006', nome: 'Reforma Recepção Principal',
      unidade: 'Unidade Paulista', centroCusto: 'CC-PAULISTA-02',
      capexClass: 'Obra Civil',
      complexidade: Complexidade.BAIXA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_PROJETOS,
      dataInicio: new Date('2025-04-01'), dataFimPrevista: new Date('2025-08-31'),
      responsavelSeed: ana, tapStatus: TapStatus.ENTREGUE,
    },
    {
      numero: 'PRJ-2025-007', nome: 'Adequação SPDA',
      unidade: 'Hospital Itaim', centroCusto: 'CC-ITAIM-05',
      capexClass: 'Infraestrutura', glpi: 'GLPI-2025-007',
      complexidade: Complexidade.MEDIA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_PROJETOS,
      dataInicio: new Date('2025-04-10'), dataFimPrevista: new Date('2025-11-08'),
      responsavelSeed: pedro, tapStatus: TapStatus.PENDENTE,
    },
    {
      numero: 'PRJ-2025-008', nome: 'Climatização Data Center',
      unidade: 'Unidade Paulista', centroCusto: 'CC-PAULISTA-03',
      capexClass: 'Equipamento', glpi: 'GLPI-2025-008',
      complexidade: Complexidade.ALTA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_PROJETOS,
      dataInicio: new Date('2025-04-18'), dataFimPrevista: new Date('2026-03-15'),
      responsavelSeed: marcos, tapStatus: TapStatus.ENTREGUE,
    },
    // ── EM_OBRAS ──────────────────────────────────────────────────────
    {
      numero: 'PRJ-2025-009', nome: 'Pintura Fachada',
      unidade: 'Hospital Itaim', centroCusto: 'CC-ITAIM-06',
      capexClass: 'Obra Civil', glpi: 'GLPI-2025-009',
      complexidade: Complexidade.BAIXA, slaType: SlaType.PERSONALIZADO,
      status: ProjectStatus.EM_OBRAS,
      dataInicio: new Date('2025-04-22'), dataFimPrevista: new Date('2025-08-05'),
      responsavelSeed: bruno, tapStatus: TapStatus.ENTREGUE,
    },
    {
      numero: 'PRJ-2025-010', nome: 'Adequação Casa de Máquinas',
      unidade: 'Hospital Itaim', centroCusto: 'CC-ITAIM-07',
      capexClass: 'Infraestrutura',
      complexidade: Complexidade.MEDIA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_OBRAS,
      dataInicio: new Date('2025-05-02'), dataFimPrevista: new Date('2026-01-31'),
      responsavelSeed: pedro, tapStatus: TapStatus.ENTREGUE,
    },
    {
      numero: 'PRJ-2025-011', nome: 'Reforma de Consultórios',
      unidade: 'Unidade Jardins', centroCusto: 'CC-JARDINS-01',
      capexClass: 'Obra Civil', glpi: 'GLPI-2025-011',
      complexidade: Complexidade.BAIXA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_OBRAS,
      dataInicio: new Date('2025-05-06'), dataFimPrevista: new Date('2025-11-05'),
      responsavelSeed: ana, tapStatus: TapStatus.ENTREGUE,
    },
    {
      numero: 'PRJ-2025-012', nome: 'Ampliação Diagnóstico por Imagem',
      unidade: 'Hospital Itaim', centroCusto: 'CC-ITAIM-08',
      capexClass: 'Equipamento', glpi: 'GLPI-2025-012',
      complexidade: Complexidade.ALTA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_OBRAS,
      dataInicio: new Date('2025-05-13'), dataFimPrevista: new Date('2026-06-10'),
      responsavelSeed: marcos, tapStatus: TapStatus.ENTREGUE,
    },
    // ── 2024 (histórico — já em Projetos) ────────────────────────────
    {
      numero: 'PRJ-2024-018', nome: 'Retrofit Centro Cirúrgico',
      unidade: 'Bela Vista', centroCusto: 'CC-BELAVISTA-01',
      capexClass: 'Obra Civil', glpi: 'GLPI-2024-018',
      complexidade: Complexidade.ALTA, slaType: SlaType.PADRAO,
      status: ProjectStatus.EM_PROJETOS,
      dataInicio: new Date('2024-11-20'), dataFimPrevista: new Date('2025-10-29'),
      responsavelSeed: carla, tapStatus: TapStatus.ENTREGUE,
    },
    {
      numero: 'PRJ-2024-021', nome: 'Adequação Ambulatórios',
      unidade: 'Jardins', centroCusto: 'CC-JARDINS-02',
      capexClass: 'Obra Civil', glpi: 'GLPI-2024-021',
      complexidade: Complexidade.BAIXA, slaType: SlaType.PERSONALIZADO,
      status: ProjectStatus.EM_PROJETOS,
      dataInicio: new Date('2024-12-05'), dataFimPrevista: new Date('2025-07-05'),
      responsavelSeed: bruno, tapStatus: TapStatus.PENDENTE,
    },
  ]

  for (const pd of projectsData) {
    const { responsavelSeed, tapStatus, ...projectFields } = pd

    const project = await prisma.project.create({
      data: { ...projectFields, criadoPorId: planejador.id },
    })

    // Macro steps globais (Planejamento perspective)
    const globalSteps = buildGlobalMacroSteps(project.id, planejador.id, project.dataInicio, project.status)
    await prisma.macroStep.createMany({ data: globalSteps })

    // ProjectArea + macro steps de área para projetos não em Planejamento
    if (project.status !== 'PLANEJAMENTO' && responsavelSeed) {
      // Area PROJETOS
      const areaProj = await prisma.projectArea.create({
        data: {
          projectId: project.id,
          area: 'PROJETOS',
          responsavelId: responsavelSeed.id,
          tapStatus: tapStatus ?? TapStatus.PENDENTE,
          dataAceite: addDays(project.dataInicio, 3),
        },
      })

      const areaSteps = buildAreaProjetosSteps(project.id, areaProj.id, responsavelSeed.id, project.dataInicio, project.status)
      await prisma.macroStep.createMany({ data: areaSteps })

      // Area OBRAS (apenas para projetos em obras)
      if (project.status === 'EM_OBRAS') {
        await prisma.projectArea.create({
          data: {
            projectId: project.id,
            area: 'OBRAS',
            responsavelId: responsavelSeed.id,
            tapStatus: TapStatus.ENTREGUE,
            dataAceite: addDays(project.dataInicio, 30),
          },
        })
      }
    }
  }

  console.log(`✅ Projetos criados: ${projectsData.length}`)

  const totalSteps = await prisma.macroStep.count()
  const totalAreas = await prisma.projectArea.count()
  console.log(`✅ MacroSteps criados: ${totalSteps}`)
  console.log(`✅ ProjectAreas criadas: ${totalAreas}`)
  console.log('🎉 Seed concluído com sucesso!')
}

main()
  .catch((e) => { console.error('❌ Seed falhou:', e); process.exit(1) })
  .finally(() => prisma.$disconnect())

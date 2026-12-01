import * as t from 'io-ts'

import { ErrorCodeKey } from '../errors'
import { LeaveOfAbsenceType } from './internal/absence-type'
import { AllowanceType } from './internal/allowance-type'
import { PayRollCostCenter } from './internal/cost-center'
import { Dependant } from './internal/dependant'
import { Employee } from './internal/employee'
import { EmployeesManager } from './internal/employees-manager'
import { FunctionalHistory } from './internal/functional-history'
import { Positions } from './internal/occupation'
import { Person } from './internal/person'
import { StabilityType } from './internal/stability-type'
import { Classes } from './internal/training'
import { TrainingHistory } from './internal/training-history'
import { WorkingShifts } from './internal/workshift'
import { datetime, pick } from '../custom-types'
import { AllowanceInfo } from './schemas/Allowance_1_000'
import { AdditionalInfo } from './schemas/Additional_1_000'
import { SpecialRetirementInfo } from './schemas/SpecialRetirement_1_000'
import { InformationDeficienciesInfo } from './schemas/InformationDeficiencies'
import { LeaveOfAbsenceInfo } from './schemas/LeaveOfAbsenceControl_1_000'
import { StabilityControlInfo } from './schemas/StabilityControl_1_000'
import { TrainingNecessityInfo } from './schemas/TrainingNecessity_1_000'
import {
    Department,
    MedicalConsultation,
    Position,
    SickNote,
    Accredited,
    ClinicalQuiz,
    Deficiencies,
    Document,
    IpeDelivery,
    MedicalRecord,
    SSTOccupation,
    Quiz,
    Risk,
    Vaccine
} from './index'
import {
    userMessage,
    metaMessage,
    senderMessage,
    Identification
} from '../constructors'
import { PreMedicalCertificateInfo } from './internal/pre-medical-certificate'
import { ElectionProcessInfo } from './internal/election-process'
import { CandidateInfo, CandidateListInfo } from './internal/candidate'
import { VoteInfo, VoteRecordInfo } from './internal/vote'
import { BranchInfo } from './internal/branch'
import {
    EmployeeConsultationInfo,
    EmployeeIpeInfo,
    EmployeeRiskInfo
} from './internal/employee-self-service'
import {
    EmployeeAbsence,
    EmployeeAbsencePage,
    EmployeeAbsenceRecord,
    EmployeeAbsenceUpdate
} from './internal/employee-absence'
import {
    Customer,
    CustomerPage,
    CustomerRecord,
    CustomerUpdate
} from './internal/customer'
import {
    CustomerAllocation,
    CustomerAllocationPage,
    CustomerAllocationRecord,
    CustomerAllocationUpdate
} from './internal/customer-allocation'
import {
    AccreditedClinic,
    AdmissionAppointment,
    AdmissionAppointmentInput,
    AdmissionAppointmentUpdate,
    EmployeeQualification,
    ExpectedExamSimulation,
    PersonAso,
    ScheduleQuery,
    SchedulingDoctor,
    VacancyExposure,
    VacancyQuery,
    VacancyTraining
} from './internal/admission'

/**
 * Greeting message sent by the broker to the backend, specifiying how the
 * communication should be made and any possible needed parameters.
 */
export const Greeting = t.type({
    /** Queue the broker will be listening for answers from the backend. */
    queue: t.string,
    /** AMQP options for the answer queue, taken from amqplib. */
    options: t.partial({
        exclusive: t.boolean,
        durable: t.boolean,
        autoDelete: t.boolean,
        arguments: t.unknown,
        messageTtl: t.number,
        expires: t.number,
        deadLetterExchange: t.string,
        deadLetterRoutingKey: t.string,
        maxLength: t.number,
        maxPriority: t.number
    })
})
export type Greeting = t.TypeOf<typeof Greeting>

export const IntegrationBlocked = t.intersection([
    t.type({
        integration: t.string,
        erpCompany: t.string,
        erpBranch: t.string,
        email: t.string
    }),
    t.partial({
        reason: t.string
    })
])

export type IntegrationBlocked = t.TypeOf<typeof IntegrationBlocked>

export const TError = t.intersection([
    t.type({ type: ErrorCodeKey }),
    t.partial({ payload: t.string })
])

export type TError = t.TypeOf<typeof TError>

/**
 * Possible business messages.
 */
export const BusinessMessage = t.union([
    userMessage('costcenter',               t.array(PayRollCostCenter)),
    userMessage('occupation',               t.array(Positions)),
    userMessage('workshift',                t.array(WorkingShifts)),
    userMessage('training',                 t.array(Classes)),
    userMessage('absencetype',              t.array(LeaveOfAbsenceType)),
    userMessage('allowancetype',            t.array(AllowanceType)),
    userMessage('stabilitytype',            t.array(StabilityType)),
    userMessage('person',                   t.array(Person)),
    userMessage('employee',                 t.array(Employee)),
    userMessage('employeesmanager',         t.array(EmployeesManager)),
    userMessage('dependant',                t.array(Dependant)),
    userMessage('functionalhistory',        t.array(FunctionalHistory)),
    userMessage('traininghistory',          t.array(TrainingHistory)),
    userMessage('department',               t.array(Department)),
    userMessage('position',                 t.array(Position)),
    userMessage('sicknote',                 t.array(SickNote)),
    userMessage('medicalconsultation',      t.array(MedicalConsultation)),
    userMessage('accredited',               t.array(Accredited)),
    userMessage('clinicalquiz',             t.array(ClinicalQuiz)),
    userMessage('deficiencies',             t.array(Deficiencies)),
    userMessage('document',                 t.array(Document)),
    userMessage('ipedelivery',              t.array(IpeDelivery)),
    userMessage('medicalrecord',            t.array(MedicalRecord)),
    userMessage('sstoccupation',            t.array(SSTOccupation)),
    userMessage('quiz',                     t.array(Quiz)),
    userMessage('risk',                     t.array(Risk)),
    userMessage('vaccine',                  t.array(Vaccine)),
    userMessage('premedicalcertificate',    t.array(PreMedicalCertificateInfo)),
    userMessage('electionprocess',          t.array(ElectionProcessInfo)),
    userMessage('candidate',                t.array(CandidateInfo)),
    userMessage('candidatelist',            t.array(CandidateListInfo)),
    userMessage('vote',                     t.array(VoteInfo)),
    userMessage('voterecord',               t.array(VoteRecordInfo)),
    userMessage('employeeconsultation',     t.array(EmployeeConsultationInfo)),
    userMessage('employeeipe',              t.array(EmployeeIpeInfo)),
    userMessage('employeerisk',             t.array(EmployeeRiskInfo)),
    userMessage('absence',                  t.array(EmployeeAbsence)),
    userMessage('customer',                 t.array(Customer)),
    userMessage('customerallocation',       t.array(CustomerAllocation)),
    userMessage('personaso',                t.array(PersonAso)),
    userMessage('expectedexamsimulation',   t.array(ExpectedExamSimulation)),
    userMessage('exposuresimulation',       t.array(VacancyExposure)),
    userMessage('requiredtrainingsimulation', t.array(VacancyTraining)),
    userMessage('schedulingdoctor',         t.array(SchedulingDoctor)),
    userMessage('accreditedclinic',         t.array(AccreditedClinic)),
    userMessage('employeequalification',    t.array(EmployeeQualification)),
])
export type BusinessMessage = t.TypeOf<typeof BusinessMessage>

export const SenderMessageContent = t.union([
    senderMessage('allowance', AllowanceInfo),
    senderMessage('additional', AdditionalInfo),
    senderMessage('specialRetirement', SpecialRetirementInfo),
    senderMessage('informationDeficiencies', InformationDeficienciesInfo),
    senderMessage('leaveofabscence', LeaveOfAbsenceInfo),
    senderMessage('stability', StabilityControlInfo),
    senderMessage('trainingnecessity', TrainingNecessityInfo)
])
export type SenderMessageContent = t.TypeOf<typeof SenderMessageContent>

export const SenderMessage = t.type({
    kind: t.literal('send'),
    identification: Identification,
    content: SenderMessageContent
})
export type SenderMessage = t.TypeOf<typeof SenderMessage>

export const SenderResponseMessage = t.intersection([
    t.type({
        kind: t.literal('senderResponse')
    }),
    t.partial({
        errorMessage: t.string,
        bodyMessage: t.string
    })
])
export type SenderResponseMessage = t.TypeOf<typeof SenderResponseMessage>

export const RequesterResponseMessage = t.intersection([
    t.type({
        kind: t.literal('requesterResponse'),
        status: t.number
    }),
    t.partial({
        errorMessage: t.string
    })
])
export type RequesterResponseMessage = t.TypeOf<typeof SenderResponseMessage>

// Reply that hermes hands back to the ERP client instead of echoing the
// request. Content stays untyped: hermes decodes it as t.array(UnknownRecord).
export const ResponseToClientMessage = userMessage(
    'responseToClient',
    t.array(t.UnknownRecord)
)
export type ResponseToClientMessage = t.TypeOf<typeof ResponseToClientMessage>

/**
 * Onboarding TOTVS — descobrir filiais (com empresa) via TTalk.
 * Backend → broker → TOTVS → broker → backend (request-reply via RabbitMQ).
 * O broker faz o HTTP outbound; backend só publica intenção e aguarda reply.
 * Spec: .docs/totvs-api/discover-branches.md
 *
 * `erpLine` seleciona path e mapper no broker (valores lowercase do enum
 * ErpLine do backend). Ausente = Protheus (retrocompat). Datasul não tem
 * API de Branches → broker responde NotImplemented sem chamada HTTP.
 */
export const DiscoverErpBranchesRequest = t.intersection([
    t.type({
        url: t.string
    }),
    t.partial({
        port: t.number,
        user: t.string,
        password: t.string,
        erpLine: t.union([
            t.literal('protheus'),
            t.literal('rm'),
            t.literal('datasul')
        ])
    })
])
export type DiscoverErpBranchesRequest =
    t.TypeOf<typeof DiscoverErpBranchesRequest>

export const DiscoverErpBranchesError = t.union([
    t.literal('Timeout'),
    t.literal('Auth'),
    t.literal('Unreachable'),
    t.literal('NotImplemented'),
    t.literal('Unknown')
])
export type DiscoverErpBranchesError =
    t.TypeOf<typeof DiscoverErpBranchesError>

export const DiscoverErpBranchesResponse = t.intersection([
    t.type({
        branches: t.array(BranchInfo)
    }),
    t.partial({
        error: DiscoverErpBranchesError
    })
])
export type DiscoverErpBranchesResponse =
    t.TypeOf<typeof DiscoverErpBranchesResponse>

/**
 * Onboarding TOTVS bidirecional (ONB-02) — Direção B (Protheus → Quírons).
 * O Protheus envia os "Dados de acesso ao ERP" (§6 do contrato) para a rota
 * inbound do broker (`PUT /api/integracao/erp/config`); o broker resolve a
 * organização pela credencial de integração e encaminha ao backend, que grava
 * o Endpoint na matriz. broker → backend (request-reply via RabbitMQ).
 */
export const SaveErpAccessConfigRequest = t.type({
    organizationId: t.string,
    urlRest: t.string,
    usuario: t.string,
    senha: t.string
})
export type SaveErpAccessConfigRequest =
    t.TypeOf<typeof SaveErpAccessConfigRequest>

export const SaveErpAccessConfigError = t.union([
    t.literal('InvalidOrg'),
    t.literal('Unknown')
])
export type SaveErpAccessConfigError =
    t.TypeOf<typeof SaveErpAccessConfigError>

export const SaveErpAccessConfigResponse = t.intersection([
    t.type({
        ok: t.boolean
    }),
    t.partial({
        error: SaveErpAccessConfigError
    })
])
export type SaveErpAccessConfigResponse =
    t.TypeOf<typeof SaveErpAccessConfigResponse>

/**
 * Onboarding TOTVS bidirecional (ONB-02) — Direção A (Quírons → Protheus).
 * O backend gera a credencial de integração (api_access) e pede ao broker que
 * grave no ERP a URL do Quírons + a credencial, via
 * `PUT {erpUrl}/api/rh/v1/integrationcheck/quirons/config` (Basic do ERP).
 * `accessKey`/`accessSecret` viajam nos campos `usuario`/`senha` do body §3
 * (accessKey não tem `@` → o inbound do broker roteia para api_access).
 * backend → broker → Protheus → broker → backend (request-reply).
 */
export const SendQuironsConfigToErpRequest = t.intersection([
    t.type({
        erpUrl: t.string,
        erpUser: t.string,
        erpPassword: t.string,
        quironsUrl: t.string,
        accessKey: t.string,
        accessSecret: t.string
    }),
    t.partial({
        erpPort: t.number
    })
])
export type SendQuironsConfigToErpRequest =
    t.TypeOf<typeof SendQuironsConfigToErpRequest>

// Item do laudo do Verificador (contrato §3). `status` fica como string pra
// não quebrar o decode do fio caso o ERP devolva um valor fora de ok/aviso/erro.
export const ErpLaudoItem = t.intersection([
    t.type({
        id: t.string,
        titulo: t.string,
        status: t.string,
        mensagem: t.string
    }),
    t.partial({
        categoria: t.string
    })
])
export type ErpLaudoItem = t.TypeOf<typeof ErpLaudoItem>

export const SendQuironsConfigToErpError = t.union([
    t.literal('Auth'),
    t.literal('Timeout'),
    t.literal('Unreachable'),
    t.literal('Unknown')
])
export type SendQuironsConfigToErpError =
    t.TypeOf<typeof SendQuironsConfigToErpError>

export const SendQuironsConfigToErpResponse = t.intersection([
    t.type({
        gravado: t.boolean,
        mensagem: t.string,
        items: t.array(ErpLaudoItem)
    }),
    t.partial({
        error: SendQuironsConfigToErpError
    })
])
export type SendQuironsConfigToErpResponse =
    t.TypeOf<typeof SendQuironsConfigToErpResponse>

/**
 * Common content of a business message.
 */
export type BusinessObject = BusinessMessage['content'][number]

/**
 * A delete message.
 *
 * This requests external services do delete an object.
 */
export const Delete = t.intersection([
    t.type({
        kind: pick('kind', BusinessMessage)
    }),
    t.union([
        t.type({
            id: t.string
        }),
        t.type({
            erpId: t.string
        })
    ])
])
export type Delete = t.TypeOf<typeof Delete>

export const Deleted = t.type({
    id: t.string
})

export type Deleted = t.TypeOf<typeof Deleted>
/**
 * A consume request. Upon receiving this message, we should check any ERPs for
 * possible updates, and forward them back to the backend.
 *
 * Note that, according to TOTVS, requests are paginated, and should work as a
 * transaction.
 */
export const BusinessRequest = t.intersection([
    t.type({
        /**
         * Which kind of message we're requesting.
         */
        kind: pick('kind', BusinessMessage)
    }),
    t.partial({
        /** Optional starting date, requesting only newer entries. */
        date: datetime,
        /** Optional page offset of the request. */
        page: t.number,
        /** Number of items per request page. */
        pageSize: t.number,
        /** ERP item to filter. */
        erpId: t.string,
        /** Optional status of the request. */
        status: t.string,
        /** Employee (ERP id or registration) to filter, e.g. absences. */
        employeeId: t.string,
        /** Optional end of the period, paired with `date`. */
        endDate: datetime,
        /** Exam nature filter, e.g. ASOs of a candidate. */
        nature: t.string,
        /** Also answer a temporary URL of each document. */
        includeDocument: t.boolean,
        /** Job parameters of the admission simulations. */
        vacancy: VacancyQuery,
        /** Free slots to suggest; absent = no schedule. */
        schedule: ScheduleQuery
    })
])
export type BusinessRequest = t.TypeOf<typeof BusinessRequest>

export const BusinessRequestMessage = userMessage('request',  BusinessRequest)
export type BusinessRequestMessage = t.TypeOf<typeof BusinessRequestMessage>

/** Partial update of absences (PUT). Not a BusinessMessage: cannot be deleted/requested. */
export const AbsenceUpdateMessage = userMessage('absenceupdate', t.array(EmployeeAbsenceUpdate))
export type AbsenceUpdateMessage = t.TypeOf<typeof AbsenceUpdateMessage>

/** Backend answer to an absence GET: a single stored record or a page. */
export const AbsenceRecordMessage = userMessage('absencerecord', t.array(EmployeeAbsenceRecord))
export type AbsenceRecordMessage = t.TypeOf<typeof AbsenceRecordMessage>
export const AbsencePageMessage = userMessage('absencepage', EmployeeAbsencePage)
export type AbsencePageMessage = t.TypeOf<typeof AbsencePageMessage>

/** Partial update of customers (PUT). Not a BusinessMessage: cannot be deleted/requested. */
export const CustomerUpdateMessage = userMessage('customerupdate', t.array(CustomerUpdate))
export type CustomerUpdateMessage = t.TypeOf<typeof CustomerUpdateMessage>

/** Backend answer to a customer POST, PUT or GET: a single stored record or a page. */
export const CustomerRecordMessage = userMessage('customerrecord', t.array(CustomerRecord))
export type CustomerRecordMessage = t.TypeOf<typeof CustomerRecordMessage>
export const CustomerPageMessage = userMessage('customerpage', CustomerPage)
export type CustomerPageMessage = t.TypeOf<typeof CustomerPageMessage>

/** Partial update of customer allocations (PUT). Not a BusinessMessage: cannot be deleted/requested. */
export const CustomerAllocationUpdateMessage = userMessage('customerallocationupdate', t.array(CustomerAllocationUpdate))
export type CustomerAllocationUpdateMessage = t.TypeOf<typeof CustomerAllocationUpdateMessage>

/** Backend answer to a customer allocation POST, PUT or GET: a single stored record or a page. */
export const CustomerAllocationRecordMessage = userMessage('customerallocationrecord', t.array(CustomerAllocationRecord))
export type CustomerAllocationRecordMessage = t.TypeOf<typeof CustomerAllocationRecordMessage>
export const CustomerAllocationPageMessage = userMessage('customerallocationpage', CustomerAllocationPage)
export type CustomerAllocationPageMessage = t.TypeOf<typeof CustomerAllocationPageMessage>

/** Admission appointment commands. Not BusinessMessages: cannot be requested. */
export const AdmissionAppointmentMessage = userMessage('admissionappointment', t.array(AdmissionAppointmentInput))
export type AdmissionAppointmentMessage = t.TypeOf<typeof AdmissionAppointmentMessage>
export const AdmissionAppointmentUpdateMessage = userMessage('admissionappointmentupdate', t.array(AdmissionAppointmentUpdate))
export type AdmissionAppointmentUpdateMessage = t.TypeOf<typeof AdmissionAppointmentUpdateMessage>
export const AdmissionAppointmentRemoveMessage = userMessage('admissionappointmentremove', t.array(t.type({ id: t.string })))
export type AdmissionAppointmentRemoveMessage = t.TypeOf<typeof AdmissionAppointmentRemoveMessage>
/** Backend answer to POST/PUT of an admission appointment. */
export const AdmissionAppointmentRecordMessage = userMessage('admissionappointmentrecord', t.array(AdmissionAppointment))
export type AdmissionAppointmentRecordMessage = t.TypeOf<typeof AdmissionAppointmentRecordMessage>



/**
 * Message protocol used between the broker and the backend.
 */
export const Message = t.union([
    metaMessage('error',    TError),
    metaMessage('ping',     t.string),
    metaMessage('pong',     t.string),
    metaMessage('greeting', Greeting),
    metaMessage('integrationBlocked', IntegrationBlocked),
    metaMessage('discoverErpBranchesRequest',  DiscoverErpBranchesRequest),
    metaMessage('discoverErpBranchesResponse', DiscoverErpBranchesResponse),
    metaMessage('saveErpAccessConfigRequest',  SaveErpAccessConfigRequest),
    metaMessage('saveErpAccessConfigResponse', SaveErpAccessConfigResponse),
    metaMessage('sendQuironsConfigToErpRequest',  SendQuironsConfigToErpRequest),
    metaMessage('sendQuironsConfigToErpResponse', SendQuironsConfigToErpResponse),
    BusinessRequestMessage,
    userMessage('delete',   Delete),
    userMessage('deleted',  Deleted),
    AbsenceUpdateMessage,
    AbsenceRecordMessage,
    AbsencePageMessage,
    CustomerUpdateMessage,
    CustomerRecordMessage,
    CustomerPageMessage,
    CustomerAllocationUpdateMessage,
    CustomerAllocationRecordMessage,
    CustomerAllocationPageMessage,
    AdmissionAppointmentMessage,
    AdmissionAppointmentUpdateMessage,
    AdmissionAppointmentRemoveMessage,
    AdmissionAppointmentRecordMessage,
    BusinessMessage,
    SenderMessage,
    SenderResponseMessage,
    RequesterResponseMessage,
    ResponseToClientMessage
])
export type Message = t.TypeOf<typeof Message>

/**
 * Subset of messages that have an identification field.
 */
export type UserMessage = Subset<Message, { identification: any }>

// Subset of a type given a condition
type Subset<T extends Message, Cond> = T extends Cond ? T : never

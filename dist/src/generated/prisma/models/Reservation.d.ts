import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ReservationModel = runtime.Types.Result.DefaultSelection<Prisma.$ReservationPayload>;
export type AggregateReservation = {
    _count: ReservationCountAggregateOutputType | null;
    _min: ReservationMinAggregateOutputType | null;
    _max: ReservationMaxAggregateOutputType | null;
};
export type ReservationMinAggregateOutputType = {
    id: string | null;
    patientId: string | null;
    roomType: $Enums.RoomType | null;
    status: $Enums.ReservationStatus | null;
    admittedAt: Date | null;
    dischargedAt: Date | null;
};
export type ReservationMaxAggregateOutputType = {
    id: string | null;
    patientId: string | null;
    roomType: $Enums.RoomType | null;
    status: $Enums.ReservationStatus | null;
    admittedAt: Date | null;
    dischargedAt: Date | null;
};
export type ReservationCountAggregateOutputType = {
    id: number;
    patientId: number;
    roomType: number;
    status: number;
    admittedAt: number;
    dischargedAt: number;
    _all: number;
};
export type ReservationMinAggregateInputType = {
    id?: true;
    patientId?: true;
    roomType?: true;
    status?: true;
    admittedAt?: true;
    dischargedAt?: true;
};
export type ReservationMaxAggregateInputType = {
    id?: true;
    patientId?: true;
    roomType?: true;
    status?: true;
    admittedAt?: true;
    dischargedAt?: true;
};
export type ReservationCountAggregateInputType = {
    id?: true;
    patientId?: true;
    roomType?: true;
    status?: true;
    admittedAt?: true;
    dischargedAt?: true;
    _all?: true;
};
export type ReservationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReservationWhereInput;
    orderBy?: Prisma.ReservationOrderByWithRelationInput | Prisma.ReservationOrderByWithRelationInput[];
    cursor?: Prisma.ReservationWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ReservationCountAggregateInputType;
    _min?: ReservationMinAggregateInputType;
    _max?: ReservationMaxAggregateInputType;
};
export type GetReservationAggregateType<T extends ReservationAggregateArgs> = {
    [P in keyof T & keyof AggregateReservation]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateReservation[P]> : Prisma.GetScalarType<T[P], AggregateReservation[P]>;
};
export type ReservationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReservationWhereInput;
    orderBy?: Prisma.ReservationOrderByWithAggregationInput | Prisma.ReservationOrderByWithAggregationInput[];
    by: Prisma.ReservationScalarFieldEnum[] | Prisma.ReservationScalarFieldEnum;
    having?: Prisma.ReservationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ReservationCountAggregateInputType | true;
    _min?: ReservationMinAggregateInputType;
    _max?: ReservationMaxAggregateInputType;
};
export type ReservationGroupByOutputType = {
    id: string;
    patientId: string;
    roomType: $Enums.RoomType;
    status: $Enums.ReservationStatus;
    admittedAt: Date;
    dischargedAt: Date | null;
    _count: ReservationCountAggregateOutputType | null;
    _min: ReservationMinAggregateOutputType | null;
    _max: ReservationMaxAggregateOutputType | null;
};
export type GetReservationGroupByPayload<T extends ReservationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ReservationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ReservationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ReservationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ReservationGroupByOutputType[P]>;
}>>;
export type ReservationWhereInput = {
    AND?: Prisma.ReservationWhereInput | Prisma.ReservationWhereInput[];
    OR?: Prisma.ReservationWhereInput[];
    NOT?: Prisma.ReservationWhereInput | Prisma.ReservationWhereInput[];
    id?: Prisma.StringFilter<"Reservation"> | string;
    patientId?: Prisma.StringFilter<"Reservation"> | string;
    roomType?: Prisma.EnumRoomTypeFilter<"Reservation"> | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFilter<"Reservation"> | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFilter<"Reservation"> | Date | string;
    dischargedAt?: Prisma.DateTimeNullableFilter<"Reservation"> | Date | string | null;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
};
export type ReservationOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    roomType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    patient?: Prisma.PatientOrderByWithRelationInput;
};
export type ReservationWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ReservationWhereInput | Prisma.ReservationWhereInput[];
    OR?: Prisma.ReservationWhereInput[];
    NOT?: Prisma.ReservationWhereInput | Prisma.ReservationWhereInput[];
    patientId?: Prisma.StringFilter<"Reservation"> | string;
    roomType?: Prisma.EnumRoomTypeFilter<"Reservation"> | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFilter<"Reservation"> | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFilter<"Reservation"> | Date | string;
    dischargedAt?: Prisma.DateTimeNullableFilter<"Reservation"> | Date | string | null;
    patient?: Prisma.XOR<Prisma.PatientScalarRelationFilter, Prisma.PatientWhereInput>;
}, "id">;
export type ReservationOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    roomType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ReservationCountOrderByAggregateInput;
    _max?: Prisma.ReservationMaxOrderByAggregateInput;
    _min?: Prisma.ReservationMinOrderByAggregateInput;
};
export type ReservationScalarWhereWithAggregatesInput = {
    AND?: Prisma.ReservationScalarWhereWithAggregatesInput | Prisma.ReservationScalarWhereWithAggregatesInput[];
    OR?: Prisma.ReservationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ReservationScalarWhereWithAggregatesInput | Prisma.ReservationScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Reservation"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"Reservation"> | string;
    roomType?: Prisma.EnumRoomTypeWithAggregatesFilter<"Reservation"> | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusWithAggregatesFilter<"Reservation"> | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeWithAggregatesFilter<"Reservation"> | Date | string;
    dischargedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Reservation"> | Date | string | null;
};
export type ReservationCreateInput = {
    id?: string;
    roomType: $Enums.RoomType;
    status?: $Enums.ReservationStatus;
    admittedAt?: Date | string;
    dischargedAt?: Date | string | null;
    patient: Prisma.PatientCreateNestedOneWithoutReservationsInput;
};
export type ReservationUncheckedCreateInput = {
    id?: string;
    patientId: string;
    roomType: $Enums.RoomType;
    status?: $Enums.ReservationStatus;
    admittedAt?: Date | string;
    dischargedAt?: Date | string | null;
};
export type ReservationUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomType?: Prisma.EnumRoomTypeFieldUpdateOperationsInput | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    patient?: Prisma.PatientUpdateOneRequiredWithoutReservationsNestedInput;
};
export type ReservationUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomType?: Prisma.EnumRoomTypeFieldUpdateOperationsInput | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ReservationCreateManyInput = {
    id?: string;
    patientId: string;
    roomType: $Enums.RoomType;
    status?: $Enums.ReservationStatus;
    admittedAt?: Date | string;
    dischargedAt?: Date | string | null;
};
export type ReservationUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomType?: Prisma.EnumRoomTypeFieldUpdateOperationsInput | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ReservationUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    roomType?: Prisma.EnumRoomTypeFieldUpdateOperationsInput | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ReservationListRelationFilter = {
    every?: Prisma.ReservationWhereInput;
    some?: Prisma.ReservationWhereInput;
    none?: Prisma.ReservationWhereInput;
};
export type ReservationOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ReservationCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    roomType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrder;
};
export type ReservationMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    roomType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrder;
};
export type ReservationMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    roomType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    admittedAt?: Prisma.SortOrder;
    dischargedAt?: Prisma.SortOrder;
};
export type ReservationCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.ReservationCreateWithoutPatientInput, Prisma.ReservationUncheckedCreateWithoutPatientInput> | Prisma.ReservationCreateWithoutPatientInput[] | Prisma.ReservationUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.ReservationCreateOrConnectWithoutPatientInput | Prisma.ReservationCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.ReservationCreateManyPatientInputEnvelope;
    connect?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
};
export type ReservationUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.ReservationCreateWithoutPatientInput, Prisma.ReservationUncheckedCreateWithoutPatientInput> | Prisma.ReservationCreateWithoutPatientInput[] | Prisma.ReservationUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.ReservationCreateOrConnectWithoutPatientInput | Prisma.ReservationCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.ReservationCreateManyPatientInputEnvelope;
    connect?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
};
export type ReservationUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.ReservationCreateWithoutPatientInput, Prisma.ReservationUncheckedCreateWithoutPatientInput> | Prisma.ReservationCreateWithoutPatientInput[] | Prisma.ReservationUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.ReservationCreateOrConnectWithoutPatientInput | Prisma.ReservationCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.ReservationUpsertWithWhereUniqueWithoutPatientInput | Prisma.ReservationUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.ReservationCreateManyPatientInputEnvelope;
    set?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
    disconnect?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
    delete?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
    connect?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
    update?: Prisma.ReservationUpdateWithWhereUniqueWithoutPatientInput | Prisma.ReservationUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.ReservationUpdateManyWithWhereWithoutPatientInput | Prisma.ReservationUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.ReservationScalarWhereInput | Prisma.ReservationScalarWhereInput[];
};
export type ReservationUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.ReservationCreateWithoutPatientInput, Prisma.ReservationUncheckedCreateWithoutPatientInput> | Prisma.ReservationCreateWithoutPatientInput[] | Prisma.ReservationUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.ReservationCreateOrConnectWithoutPatientInput | Prisma.ReservationCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.ReservationUpsertWithWhereUniqueWithoutPatientInput | Prisma.ReservationUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.ReservationCreateManyPatientInputEnvelope;
    set?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
    disconnect?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
    delete?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
    connect?: Prisma.ReservationWhereUniqueInput | Prisma.ReservationWhereUniqueInput[];
    update?: Prisma.ReservationUpdateWithWhereUniqueWithoutPatientInput | Prisma.ReservationUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.ReservationUpdateManyWithWhereWithoutPatientInput | Prisma.ReservationUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.ReservationScalarWhereInput | Prisma.ReservationScalarWhereInput[];
};
export type EnumReservationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ReservationStatus;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type ReservationCreateWithoutPatientInput = {
    id?: string;
    roomType: $Enums.RoomType;
    status?: $Enums.ReservationStatus;
    admittedAt?: Date | string;
    dischargedAt?: Date | string | null;
};
export type ReservationUncheckedCreateWithoutPatientInput = {
    id?: string;
    roomType: $Enums.RoomType;
    status?: $Enums.ReservationStatus;
    admittedAt?: Date | string;
    dischargedAt?: Date | string | null;
};
export type ReservationCreateOrConnectWithoutPatientInput = {
    where: Prisma.ReservationWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReservationCreateWithoutPatientInput, Prisma.ReservationUncheckedCreateWithoutPatientInput>;
};
export type ReservationCreateManyPatientInputEnvelope = {
    data: Prisma.ReservationCreateManyPatientInput | Prisma.ReservationCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type ReservationUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.ReservationWhereUniqueInput;
    update: Prisma.XOR<Prisma.ReservationUpdateWithoutPatientInput, Prisma.ReservationUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.ReservationCreateWithoutPatientInput, Prisma.ReservationUncheckedCreateWithoutPatientInput>;
};
export type ReservationUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.ReservationWhereUniqueInput;
    data: Prisma.XOR<Prisma.ReservationUpdateWithoutPatientInput, Prisma.ReservationUncheckedUpdateWithoutPatientInput>;
};
export type ReservationUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.ReservationScalarWhereInput;
    data: Prisma.XOR<Prisma.ReservationUpdateManyMutationInput, Prisma.ReservationUncheckedUpdateManyWithoutPatientInput>;
};
export type ReservationScalarWhereInput = {
    AND?: Prisma.ReservationScalarWhereInput | Prisma.ReservationScalarWhereInput[];
    OR?: Prisma.ReservationScalarWhereInput[];
    NOT?: Prisma.ReservationScalarWhereInput | Prisma.ReservationScalarWhereInput[];
    id?: Prisma.StringFilter<"Reservation"> | string;
    patientId?: Prisma.StringFilter<"Reservation"> | string;
    roomType?: Prisma.EnumRoomTypeFilter<"Reservation"> | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFilter<"Reservation"> | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFilter<"Reservation"> | Date | string;
    dischargedAt?: Prisma.DateTimeNullableFilter<"Reservation"> | Date | string | null;
};
export type ReservationCreateManyPatientInput = {
    id?: string;
    roomType: $Enums.RoomType;
    status?: $Enums.ReservationStatus;
    admittedAt?: Date | string;
    dischargedAt?: Date | string | null;
};
export type ReservationUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomType?: Prisma.EnumRoomTypeFieldUpdateOperationsInput | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ReservationUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomType?: Prisma.EnumRoomTypeFieldUpdateOperationsInput | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ReservationUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    roomType?: Prisma.EnumRoomTypeFieldUpdateOperationsInput | $Enums.RoomType;
    status?: Prisma.EnumReservationStatusFieldUpdateOperationsInput | $Enums.ReservationStatus;
    admittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    dischargedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type ReservationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    patientId?: boolean;
    roomType?: boolean;
    status?: boolean;
    admittedAt?: boolean;
    dischargedAt?: boolean;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["reservation"]>;
export type ReservationSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    patientId?: boolean;
    roomType?: boolean;
    status?: boolean;
    admittedAt?: boolean;
    dischargedAt?: boolean;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["reservation"]>;
export type ReservationSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    patientId?: boolean;
    roomType?: boolean;
    status?: boolean;
    admittedAt?: boolean;
    dischargedAt?: boolean;
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["reservation"]>;
export type ReservationSelectScalar = {
    id?: boolean;
    patientId?: boolean;
    roomType?: boolean;
    status?: boolean;
    admittedAt?: boolean;
    dischargedAt?: boolean;
};
export type ReservationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "patientId" | "roomType" | "status" | "admittedAt" | "dischargedAt", ExtArgs["result"]["reservation"]>;
export type ReservationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
};
export type ReservationIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
};
export type ReservationIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    patient?: boolean | Prisma.PatientDefaultArgs<ExtArgs>;
};
export type $ReservationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Reservation";
    objects: {
        patient: Prisma.$PatientPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        patientId: string;
        roomType: $Enums.RoomType;
        status: $Enums.ReservationStatus;
        admittedAt: Date;
        dischargedAt: Date | null;
    }, ExtArgs["result"]["reservation"]>;
    composites: {};
};
export type ReservationGetPayload<S extends boolean | null | undefined | ReservationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ReservationPayload, S>;
export type ReservationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ReservationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ReservationCountAggregateInputType | true;
};
export interface ReservationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Reservation'];
        meta: {
            name: 'Reservation';
        };
    };
    findUnique<T extends ReservationFindUniqueArgs>(args: Prisma.SelectSubset<T, ReservationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ReservationClient<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ReservationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ReservationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ReservationClient<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ReservationFindFirstArgs>(args?: Prisma.SelectSubset<T, ReservationFindFirstArgs<ExtArgs>>): Prisma.Prisma__ReservationClient<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ReservationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ReservationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ReservationClient<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ReservationFindManyArgs>(args?: Prisma.SelectSubset<T, ReservationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ReservationCreateArgs>(args: Prisma.SelectSubset<T, ReservationCreateArgs<ExtArgs>>): Prisma.Prisma__ReservationClient<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ReservationCreateManyArgs>(args?: Prisma.SelectSubset<T, ReservationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ReservationCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ReservationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ReservationDeleteArgs>(args: Prisma.SelectSubset<T, ReservationDeleteArgs<ExtArgs>>): Prisma.Prisma__ReservationClient<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ReservationUpdateArgs>(args: Prisma.SelectSubset<T, ReservationUpdateArgs<ExtArgs>>): Prisma.Prisma__ReservationClient<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ReservationDeleteManyArgs>(args?: Prisma.SelectSubset<T, ReservationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ReservationUpdateManyArgs>(args: Prisma.SelectSubset<T, ReservationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ReservationUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ReservationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ReservationUpsertArgs>(args: Prisma.SelectSubset<T, ReservationUpsertArgs<ExtArgs>>): Prisma.Prisma__ReservationClient<runtime.Types.Result.GetResult<Prisma.$ReservationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ReservationCountArgs>(args?: Prisma.Subset<T, ReservationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ReservationCountAggregateOutputType> : number>;
    aggregate<T extends ReservationAggregateArgs>(args: Prisma.Subset<T, ReservationAggregateArgs>): Prisma.PrismaPromise<GetReservationAggregateType<T>>;
    groupBy<T extends ReservationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ReservationGroupByArgs['orderBy'];
    } : {
        orderBy?: ReservationGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ReservationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReservationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ReservationFieldRefs;
}
export interface Prisma__ReservationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    patient<T extends Prisma.PatientDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientDefaultArgs<ExtArgs>>): Prisma.Prisma__PatientClient<runtime.Types.Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ReservationFieldRefs {
    readonly id: Prisma.FieldRef<"Reservation", 'String'>;
    readonly patientId: Prisma.FieldRef<"Reservation", 'String'>;
    readonly roomType: Prisma.FieldRef<"Reservation", 'RoomType'>;
    readonly status: Prisma.FieldRef<"Reservation", 'ReservationStatus'>;
    readonly admittedAt: Prisma.FieldRef<"Reservation", 'DateTime'>;
    readonly dischargedAt: Prisma.FieldRef<"Reservation", 'DateTime'>;
}
export type ReservationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    where: Prisma.ReservationWhereUniqueInput;
};
export type ReservationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    where: Prisma.ReservationWhereUniqueInput;
};
export type ReservationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    where?: Prisma.ReservationWhereInput;
    orderBy?: Prisma.ReservationOrderByWithRelationInput | Prisma.ReservationOrderByWithRelationInput[];
    cursor?: Prisma.ReservationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReservationScalarFieldEnum | Prisma.ReservationScalarFieldEnum[];
};
export type ReservationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    where?: Prisma.ReservationWhereInput;
    orderBy?: Prisma.ReservationOrderByWithRelationInput | Prisma.ReservationOrderByWithRelationInput[];
    cursor?: Prisma.ReservationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReservationScalarFieldEnum | Prisma.ReservationScalarFieldEnum[];
};
export type ReservationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    where?: Prisma.ReservationWhereInput;
    orderBy?: Prisma.ReservationOrderByWithRelationInput | Prisma.ReservationOrderByWithRelationInput[];
    cursor?: Prisma.ReservationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReservationScalarFieldEnum | Prisma.ReservationScalarFieldEnum[];
};
export type ReservationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReservationCreateInput, Prisma.ReservationUncheckedCreateInput>;
};
export type ReservationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ReservationCreateManyInput | Prisma.ReservationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ReservationCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    data: Prisma.ReservationCreateManyInput | Prisma.ReservationCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ReservationIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ReservationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReservationUpdateInput, Prisma.ReservationUncheckedUpdateInput>;
    where: Prisma.ReservationWhereUniqueInput;
};
export type ReservationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ReservationUpdateManyMutationInput, Prisma.ReservationUncheckedUpdateManyInput>;
    where?: Prisma.ReservationWhereInput;
    limit?: number;
};
export type ReservationUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReservationUpdateManyMutationInput, Prisma.ReservationUncheckedUpdateManyInput>;
    where?: Prisma.ReservationWhereInput;
    limit?: number;
    include?: Prisma.ReservationIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ReservationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    where: Prisma.ReservationWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReservationCreateInput, Prisma.ReservationUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ReservationUpdateInput, Prisma.ReservationUncheckedUpdateInput>;
};
export type ReservationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
    where: Prisma.ReservationWhereUniqueInput;
};
export type ReservationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReservationWhereInput;
    limit?: number;
};
export type ReservationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReservationSelect<ExtArgs> | null;
    omit?: Prisma.ReservationOmit<ExtArgs> | null;
    include?: Prisma.ReservationInclude<ExtArgs> | null;
};

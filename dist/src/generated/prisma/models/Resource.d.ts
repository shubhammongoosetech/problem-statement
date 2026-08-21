import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ResourceModel = runtime.Types.Result.DefaultSelection<Prisma.$ResourcePayload>;
export type AggregateResource = {
    _count: ResourceCountAggregateOutputType | null;
    _avg: ResourceAvgAggregateOutputType | null;
    _sum: ResourceSumAggregateOutputType | null;
    _min: ResourceMinAggregateOutputType | null;
    _max: ResourceMaxAggregateOutputType | null;
};
export type ResourceAvgAggregateOutputType = {
    total: number | null;
    available: number | null;
};
export type ResourceSumAggregateOutputType = {
    total: number | null;
    available: number | null;
};
export type ResourceMinAggregateOutputType = {
    id: string | null;
    type: $Enums.ResourceType | null;
    name: string | null;
    total: number | null;
    available: number | null;
    updatedAt: Date | null;
};
export type ResourceMaxAggregateOutputType = {
    id: string | null;
    type: $Enums.ResourceType | null;
    name: string | null;
    total: number | null;
    available: number | null;
    updatedAt: Date | null;
};
export type ResourceCountAggregateOutputType = {
    id: number;
    type: number;
    name: number;
    total: number;
    available: number;
    updatedAt: number;
    _all: number;
};
export type ResourceAvgAggregateInputType = {
    total?: true;
    available?: true;
};
export type ResourceSumAggregateInputType = {
    total?: true;
    available?: true;
};
export type ResourceMinAggregateInputType = {
    id?: true;
    type?: true;
    name?: true;
    total?: true;
    available?: true;
    updatedAt?: true;
};
export type ResourceMaxAggregateInputType = {
    id?: true;
    type?: true;
    name?: true;
    total?: true;
    available?: true;
    updatedAt?: true;
};
export type ResourceCountAggregateInputType = {
    id?: true;
    type?: true;
    name?: true;
    total?: true;
    available?: true;
    updatedAt?: true;
    _all?: true;
};
export type ResourceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ResourceWhereInput;
    orderBy?: Prisma.ResourceOrderByWithRelationInput | Prisma.ResourceOrderByWithRelationInput[];
    cursor?: Prisma.ResourceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ResourceCountAggregateInputType;
    _avg?: ResourceAvgAggregateInputType;
    _sum?: ResourceSumAggregateInputType;
    _min?: ResourceMinAggregateInputType;
    _max?: ResourceMaxAggregateInputType;
};
export type GetResourceAggregateType<T extends ResourceAggregateArgs> = {
    [P in keyof T & keyof AggregateResource]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateResource[P]> : Prisma.GetScalarType<T[P], AggregateResource[P]>;
};
export type ResourceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ResourceWhereInput;
    orderBy?: Prisma.ResourceOrderByWithAggregationInput | Prisma.ResourceOrderByWithAggregationInput[];
    by: Prisma.ResourceScalarFieldEnum[] | Prisma.ResourceScalarFieldEnum;
    having?: Prisma.ResourceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ResourceCountAggregateInputType | true;
    _avg?: ResourceAvgAggregateInputType;
    _sum?: ResourceSumAggregateInputType;
    _min?: ResourceMinAggregateInputType;
    _max?: ResourceMaxAggregateInputType;
};
export type ResourceGroupByOutputType = {
    id: string;
    type: $Enums.ResourceType;
    name: string;
    total: number;
    available: number;
    updatedAt: Date;
    _count: ResourceCountAggregateOutputType | null;
    _avg: ResourceAvgAggregateOutputType | null;
    _sum: ResourceSumAggregateOutputType | null;
    _min: ResourceMinAggregateOutputType | null;
    _max: ResourceMaxAggregateOutputType | null;
};
export type GetResourceGroupByPayload<T extends ResourceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ResourceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ResourceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ResourceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ResourceGroupByOutputType[P]>;
}>>;
export type ResourceWhereInput = {
    AND?: Prisma.ResourceWhereInput | Prisma.ResourceWhereInput[];
    OR?: Prisma.ResourceWhereInput[];
    NOT?: Prisma.ResourceWhereInput | Prisma.ResourceWhereInput[];
    id?: Prisma.StringFilter<"Resource"> | string;
    type?: Prisma.EnumResourceTypeFilter<"Resource"> | $Enums.ResourceType;
    name?: Prisma.StringFilter<"Resource"> | string;
    total?: Prisma.IntFilter<"Resource"> | number;
    available?: Prisma.IntFilter<"Resource"> | number;
    updatedAt?: Prisma.DateTimeFilter<"Resource"> | Date | string;
};
export type ResourceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    total?: Prisma.SortOrder;
    available?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ResourceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    type?: $Enums.ResourceType;
    AND?: Prisma.ResourceWhereInput | Prisma.ResourceWhereInput[];
    OR?: Prisma.ResourceWhereInput[];
    NOT?: Prisma.ResourceWhereInput | Prisma.ResourceWhereInput[];
    name?: Prisma.StringFilter<"Resource"> | string;
    total?: Prisma.IntFilter<"Resource"> | number;
    available?: Prisma.IntFilter<"Resource"> | number;
    updatedAt?: Prisma.DateTimeFilter<"Resource"> | Date | string;
}, "id" | "type">;
export type ResourceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    total?: Prisma.SortOrder;
    available?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ResourceCountOrderByAggregateInput;
    _avg?: Prisma.ResourceAvgOrderByAggregateInput;
    _max?: Prisma.ResourceMaxOrderByAggregateInput;
    _min?: Prisma.ResourceMinOrderByAggregateInput;
    _sum?: Prisma.ResourceSumOrderByAggregateInput;
};
export type ResourceScalarWhereWithAggregatesInput = {
    AND?: Prisma.ResourceScalarWhereWithAggregatesInput | Prisma.ResourceScalarWhereWithAggregatesInput[];
    OR?: Prisma.ResourceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ResourceScalarWhereWithAggregatesInput | Prisma.ResourceScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Resource"> | string;
    type?: Prisma.EnumResourceTypeWithAggregatesFilter<"Resource"> | $Enums.ResourceType;
    name?: Prisma.StringWithAggregatesFilter<"Resource"> | string;
    total?: Prisma.IntWithAggregatesFilter<"Resource"> | number;
    available?: Prisma.IntWithAggregatesFilter<"Resource"> | number;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Resource"> | Date | string;
};
export type ResourceCreateInput = {
    id?: string;
    type: $Enums.ResourceType;
    name: string;
    total: number;
    available: number;
    updatedAt?: Date | string;
};
export type ResourceUncheckedCreateInput = {
    id?: string;
    type: $Enums.ResourceType;
    name: string;
    total: number;
    available: number;
    updatedAt?: Date | string;
};
export type ResourceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumResourceTypeFieldUpdateOperationsInput | $Enums.ResourceType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    total?: Prisma.IntFieldUpdateOperationsInput | number;
    available?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResourceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumResourceTypeFieldUpdateOperationsInput | $Enums.ResourceType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    total?: Prisma.IntFieldUpdateOperationsInput | number;
    available?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResourceCreateManyInput = {
    id?: string;
    type: $Enums.ResourceType;
    name: string;
    total: number;
    available: number;
    updatedAt?: Date | string;
};
export type ResourceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumResourceTypeFieldUpdateOperationsInput | $Enums.ResourceType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    total?: Prisma.IntFieldUpdateOperationsInput | number;
    available?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResourceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumResourceTypeFieldUpdateOperationsInput | $Enums.ResourceType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    total?: Prisma.IntFieldUpdateOperationsInput | number;
    available?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResourceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    total?: Prisma.SortOrder;
    available?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ResourceAvgOrderByAggregateInput = {
    total?: Prisma.SortOrder;
    available?: Prisma.SortOrder;
};
export type ResourceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    total?: Prisma.SortOrder;
    available?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ResourceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    total?: Prisma.SortOrder;
    available?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ResourceSumOrderByAggregateInput = {
    total?: Prisma.SortOrder;
    available?: Prisma.SortOrder;
};
export type EnumResourceTypeFieldUpdateOperationsInput = {
    set?: $Enums.ResourceType;
};
export type ResourceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    name?: boolean;
    total?: boolean;
    available?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["resource"]>;
export type ResourceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    name?: boolean;
    total?: boolean;
    available?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["resource"]>;
export type ResourceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    name?: boolean;
    total?: boolean;
    available?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["resource"]>;
export type ResourceSelectScalar = {
    id?: boolean;
    type?: boolean;
    name?: boolean;
    total?: boolean;
    available?: boolean;
    updatedAt?: boolean;
};
export type ResourceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "type" | "name" | "total" | "available" | "updatedAt", ExtArgs["result"]["resource"]>;
export type $ResourcePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Resource";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        type: $Enums.ResourceType;
        name: string;
        total: number;
        available: number;
        updatedAt: Date;
    }, ExtArgs["result"]["resource"]>;
    composites: {};
};
export type ResourceGetPayload<S extends boolean | null | undefined | ResourceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ResourcePayload, S>;
export type ResourceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ResourceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ResourceCountAggregateInputType | true;
};
export interface ResourceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Resource'];
        meta: {
            name: 'Resource';
        };
    };
    findUnique<T extends ResourceFindUniqueArgs>(args: Prisma.SelectSubset<T, ResourceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ResourceClient<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ResourceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ResourceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ResourceClient<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ResourceFindFirstArgs>(args?: Prisma.SelectSubset<T, ResourceFindFirstArgs<ExtArgs>>): Prisma.Prisma__ResourceClient<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ResourceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ResourceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ResourceClient<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ResourceFindManyArgs>(args?: Prisma.SelectSubset<T, ResourceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ResourceCreateArgs>(args: Prisma.SelectSubset<T, ResourceCreateArgs<ExtArgs>>): Prisma.Prisma__ResourceClient<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ResourceCreateManyArgs>(args?: Prisma.SelectSubset<T, ResourceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ResourceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ResourceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ResourceDeleteArgs>(args: Prisma.SelectSubset<T, ResourceDeleteArgs<ExtArgs>>): Prisma.Prisma__ResourceClient<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ResourceUpdateArgs>(args: Prisma.SelectSubset<T, ResourceUpdateArgs<ExtArgs>>): Prisma.Prisma__ResourceClient<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ResourceDeleteManyArgs>(args?: Prisma.SelectSubset<T, ResourceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ResourceUpdateManyArgs>(args: Prisma.SelectSubset<T, ResourceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ResourceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ResourceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ResourceUpsertArgs>(args: Prisma.SelectSubset<T, ResourceUpsertArgs<ExtArgs>>): Prisma.Prisma__ResourceClient<runtime.Types.Result.GetResult<Prisma.$ResourcePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ResourceCountArgs>(args?: Prisma.Subset<T, ResourceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ResourceCountAggregateOutputType> : number>;
    aggregate<T extends ResourceAggregateArgs>(args: Prisma.Subset<T, ResourceAggregateArgs>): Prisma.PrismaPromise<GetResourceAggregateType<T>>;
    groupBy<T extends ResourceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ResourceGroupByArgs['orderBy'];
    } : {
        orderBy?: ResourceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ResourceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResourceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ResourceFieldRefs;
}
export interface Prisma__ResourceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ResourceFieldRefs {
    readonly id: Prisma.FieldRef<"Resource", 'String'>;
    readonly type: Prisma.FieldRef<"Resource", 'ResourceType'>;
    readonly name: Prisma.FieldRef<"Resource", 'String'>;
    readonly total: Prisma.FieldRef<"Resource", 'Int'>;
    readonly available: Prisma.FieldRef<"Resource", 'Int'>;
    readonly updatedAt: Prisma.FieldRef<"Resource", 'DateTime'>;
}
export type ResourceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    where: Prisma.ResourceWhereUniqueInput;
};
export type ResourceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    where: Prisma.ResourceWhereUniqueInput;
};
export type ResourceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    where?: Prisma.ResourceWhereInput;
    orderBy?: Prisma.ResourceOrderByWithRelationInput | Prisma.ResourceOrderByWithRelationInput[];
    cursor?: Prisma.ResourceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ResourceScalarFieldEnum | Prisma.ResourceScalarFieldEnum[];
};
export type ResourceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    where?: Prisma.ResourceWhereInput;
    orderBy?: Prisma.ResourceOrderByWithRelationInput | Prisma.ResourceOrderByWithRelationInput[];
    cursor?: Prisma.ResourceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ResourceScalarFieldEnum | Prisma.ResourceScalarFieldEnum[];
};
export type ResourceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    where?: Prisma.ResourceWhereInput;
    orderBy?: Prisma.ResourceOrderByWithRelationInput | Prisma.ResourceOrderByWithRelationInput[];
    cursor?: Prisma.ResourceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ResourceScalarFieldEnum | Prisma.ResourceScalarFieldEnum[];
};
export type ResourceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ResourceCreateInput, Prisma.ResourceUncheckedCreateInput>;
};
export type ResourceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ResourceCreateManyInput | Prisma.ResourceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ResourceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    data: Prisma.ResourceCreateManyInput | Prisma.ResourceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ResourceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ResourceUpdateInput, Prisma.ResourceUncheckedUpdateInput>;
    where: Prisma.ResourceWhereUniqueInput;
};
export type ResourceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ResourceUpdateManyMutationInput, Prisma.ResourceUncheckedUpdateManyInput>;
    where?: Prisma.ResourceWhereInput;
    limit?: number;
};
export type ResourceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ResourceUpdateManyMutationInput, Prisma.ResourceUncheckedUpdateManyInput>;
    where?: Prisma.ResourceWhereInput;
    limit?: number;
};
export type ResourceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    where: Prisma.ResourceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ResourceCreateInput, Prisma.ResourceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ResourceUpdateInput, Prisma.ResourceUncheckedUpdateInput>;
};
export type ResourceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
    where: Prisma.ResourceWhereUniqueInput;
};
export type ResourceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ResourceWhereInput;
    limit?: number;
};
export type ResourceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ResourceSelect<ExtArgs> | null;
    omit?: Prisma.ResourceOmit<ExtArgs> | null;
};

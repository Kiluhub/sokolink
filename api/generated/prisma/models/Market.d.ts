import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MarketModel = runtime.Types.Result.DefaultSelection<Prisma.$MarketPayload>;
export type AggregateMarket = {
    _count: MarketCountAggregateOutputType | null;
    _min: MarketMinAggregateOutputType | null;
    _max: MarketMaxAggregateOutputType | null;
};
export type MarketMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    location: string | null;
};
export type MarketMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    location: string | null;
};
export type MarketCountAggregateOutputType = {
    id: number;
    name: number;
    location: number;
    _all: number;
};
export type MarketMinAggregateInputType = {
    id?: true;
    name?: true;
    location?: true;
};
export type MarketMaxAggregateInputType = {
    id?: true;
    name?: true;
    location?: true;
};
export type MarketCountAggregateInputType = {
    id?: true;
    name?: true;
    location?: true;
    _all?: true;
};
export type MarketAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MarketWhereInput;
    orderBy?: Prisma.MarketOrderByWithRelationInput | Prisma.MarketOrderByWithRelationInput[];
    cursor?: Prisma.MarketWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MarketCountAggregateInputType;
    _min?: MarketMinAggregateInputType;
    _max?: MarketMaxAggregateInputType;
};
export type GetMarketAggregateType<T extends MarketAggregateArgs> = {
    [P in keyof T & keyof AggregateMarket]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMarket[P]> : Prisma.GetScalarType<T[P], AggregateMarket[P]>;
};
export type MarketGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MarketWhereInput;
    orderBy?: Prisma.MarketOrderByWithAggregationInput | Prisma.MarketOrderByWithAggregationInput[];
    by: Prisma.MarketScalarFieldEnum[] | Prisma.MarketScalarFieldEnum;
    having?: Prisma.MarketScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MarketCountAggregateInputType | true;
    _min?: MarketMinAggregateInputType;
    _max?: MarketMaxAggregateInputType;
};
export type MarketGroupByOutputType = {
    id: string;
    name: string;
    location: string;
    _count: MarketCountAggregateOutputType | null;
    _min: MarketMinAggregateOutputType | null;
    _max: MarketMaxAggregateOutputType | null;
};
type GetMarketGroupByPayload<T extends MarketGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MarketGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MarketGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MarketGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MarketGroupByOutputType[P]>;
}>>;
export type MarketWhereInput = {
    AND?: Prisma.MarketWhereInput | Prisma.MarketWhereInput[];
    OR?: Prisma.MarketWhereInput[];
    NOT?: Prisma.MarketWhereInput | Prisma.MarketWhereInput[];
    id?: Prisma.StringFilter<"Market"> | string;
    name?: Prisma.StringFilter<"Market"> | string;
    location?: Prisma.StringFilter<"Market"> | string;
    prices?: Prisma.MarketPriceListRelationFilter;
};
export type MarketOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    prices?: Prisma.MarketPriceOrderByRelationAggregateInput;
};
export type MarketWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.MarketWhereInput | Prisma.MarketWhereInput[];
    OR?: Prisma.MarketWhereInput[];
    NOT?: Prisma.MarketWhereInput | Prisma.MarketWhereInput[];
    name?: Prisma.StringFilter<"Market"> | string;
    location?: Prisma.StringFilter<"Market"> | string;
    prices?: Prisma.MarketPriceListRelationFilter;
}, "id">;
export type MarketOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    _count?: Prisma.MarketCountOrderByAggregateInput;
    _max?: Prisma.MarketMaxOrderByAggregateInput;
    _min?: Prisma.MarketMinOrderByAggregateInput;
};
export type MarketScalarWhereWithAggregatesInput = {
    AND?: Prisma.MarketScalarWhereWithAggregatesInput | Prisma.MarketScalarWhereWithAggregatesInput[];
    OR?: Prisma.MarketScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MarketScalarWhereWithAggregatesInput | Prisma.MarketScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Market"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Market"> | string;
    location?: Prisma.StringWithAggregatesFilter<"Market"> | string;
};
export type MarketCreateInput = {
    id?: string;
    name: string;
    location: string;
    prices?: Prisma.MarketPriceCreateNestedManyWithoutMarketInput;
};
export type MarketUncheckedCreateInput = {
    id?: string;
    name: string;
    location: string;
    prices?: Prisma.MarketPriceUncheckedCreateNestedManyWithoutMarketInput;
};
export type MarketUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    prices?: Prisma.MarketPriceUpdateManyWithoutMarketNestedInput;
};
export type MarketUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    prices?: Prisma.MarketPriceUncheckedUpdateManyWithoutMarketNestedInput;
};
export type MarketCreateManyInput = {
    id?: string;
    name: string;
    location: string;
};
export type MarketUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MarketUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MarketCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
};
export type MarketMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
};
export type MarketMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
};
export type MarketScalarRelationFilter = {
    is?: Prisma.MarketWhereInput;
    isNot?: Prisma.MarketWhereInput;
};
export type MarketCreateNestedOneWithoutPricesInput = {
    create?: Prisma.XOR<Prisma.MarketCreateWithoutPricesInput, Prisma.MarketUncheckedCreateWithoutPricesInput>;
    connectOrCreate?: Prisma.MarketCreateOrConnectWithoutPricesInput;
    connect?: Prisma.MarketWhereUniqueInput;
};
export type MarketUpdateOneRequiredWithoutPricesNestedInput = {
    create?: Prisma.XOR<Prisma.MarketCreateWithoutPricesInput, Prisma.MarketUncheckedCreateWithoutPricesInput>;
    connectOrCreate?: Prisma.MarketCreateOrConnectWithoutPricesInput;
    upsert?: Prisma.MarketUpsertWithoutPricesInput;
    connect?: Prisma.MarketWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MarketUpdateToOneWithWhereWithoutPricesInput, Prisma.MarketUpdateWithoutPricesInput>, Prisma.MarketUncheckedUpdateWithoutPricesInput>;
};
export type MarketCreateWithoutPricesInput = {
    id?: string;
    name: string;
    location: string;
};
export type MarketUncheckedCreateWithoutPricesInput = {
    id?: string;
    name: string;
    location: string;
};
export type MarketCreateOrConnectWithoutPricesInput = {
    where: Prisma.MarketWhereUniqueInput;
    create: Prisma.XOR<Prisma.MarketCreateWithoutPricesInput, Prisma.MarketUncheckedCreateWithoutPricesInput>;
};
export type MarketUpsertWithoutPricesInput = {
    update: Prisma.XOR<Prisma.MarketUpdateWithoutPricesInput, Prisma.MarketUncheckedUpdateWithoutPricesInput>;
    create: Prisma.XOR<Prisma.MarketCreateWithoutPricesInput, Prisma.MarketUncheckedCreateWithoutPricesInput>;
    where?: Prisma.MarketWhereInput;
};
export type MarketUpdateToOneWithWhereWithoutPricesInput = {
    where?: Prisma.MarketWhereInput;
    data: Prisma.XOR<Prisma.MarketUpdateWithoutPricesInput, Prisma.MarketUncheckedUpdateWithoutPricesInput>;
};
export type MarketUpdateWithoutPricesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MarketUncheckedUpdateWithoutPricesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type MarketCountOutputType = {
    prices: number;
};
export type MarketCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prices?: boolean | MarketCountOutputTypeCountPricesArgs;
};
export type MarketCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketCountOutputTypeSelect<ExtArgs> | null;
};
export type MarketCountOutputTypeCountPricesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MarketPriceWhereInput;
};
export type MarketSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    location?: boolean;
    prices?: boolean | Prisma.Market$pricesArgs<ExtArgs>;
    _count?: boolean | Prisma.MarketCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["market"]>;
export type MarketSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    location?: boolean;
}, ExtArgs["result"]["market"]>;
export type MarketSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    location?: boolean;
}, ExtArgs["result"]["market"]>;
export type MarketSelectScalar = {
    id?: boolean;
    name?: boolean;
    location?: boolean;
};
export type MarketOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "location", ExtArgs["result"]["market"]>;
export type MarketInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    prices?: boolean | Prisma.Market$pricesArgs<ExtArgs>;
    _count?: boolean | Prisma.MarketCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MarketIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type MarketIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $MarketPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Market";
    objects: {
        prices: Prisma.$MarketPricePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        location: string;
    }, ExtArgs["result"]["market"]>;
    composites: {};
};
export type MarketGetPayload<S extends boolean | null | undefined | MarketDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MarketPayload, S>;
export type MarketCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MarketFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MarketCountAggregateInputType | true;
};
export interface MarketDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Market'];
        meta: {
            name: 'Market';
        };
    };
    findUnique<T extends MarketFindUniqueArgs>(args: Prisma.SelectSubset<T, MarketFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MarketFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MarketFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MarketFindFirstArgs>(args?: Prisma.SelectSubset<T, MarketFindFirstArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MarketFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MarketFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MarketFindManyArgs>(args?: Prisma.SelectSubset<T, MarketFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MarketCreateArgs>(args: Prisma.SelectSubset<T, MarketCreateArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MarketCreateManyArgs>(args?: Prisma.SelectSubset<T, MarketCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MarketCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MarketCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MarketDeleteArgs>(args: Prisma.SelectSubset<T, MarketDeleteArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MarketUpdateArgs>(args: Prisma.SelectSubset<T, MarketUpdateArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MarketDeleteManyArgs>(args?: Prisma.SelectSubset<T, MarketDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MarketUpdateManyArgs>(args: Prisma.SelectSubset<T, MarketUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MarketUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MarketUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MarketUpsertArgs>(args: Prisma.SelectSubset<T, MarketUpsertArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MarketCountArgs>(args?: Prisma.Subset<T, MarketCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MarketCountAggregateOutputType> : number>;
    aggregate<T extends MarketAggregateArgs>(args: Prisma.Subset<T, MarketAggregateArgs>): Prisma.PrismaPromise<GetMarketAggregateType<T>>;
    groupBy<T extends MarketGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MarketGroupByArgs['orderBy'];
    } : {
        orderBy?: MarketGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MarketGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMarketGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MarketFieldRefs;
}
export interface Prisma__MarketClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    prices<T extends Prisma.Market$pricesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Market$pricesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MarketFieldRefs {
    readonly id: Prisma.FieldRef<"Market", 'String'>;
    readonly name: Prisma.FieldRef<"Market", 'String'>;
    readonly location: Prisma.FieldRef<"Market", 'String'>;
}
export type MarketFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    where: Prisma.MarketWhereUniqueInput;
};
export type MarketFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    where: Prisma.MarketWhereUniqueInput;
};
export type MarketFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    where?: Prisma.MarketWhereInput;
    orderBy?: Prisma.MarketOrderByWithRelationInput | Prisma.MarketOrderByWithRelationInput[];
    cursor?: Prisma.MarketWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MarketScalarFieldEnum | Prisma.MarketScalarFieldEnum[];
};
export type MarketFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    where?: Prisma.MarketWhereInput;
    orderBy?: Prisma.MarketOrderByWithRelationInput | Prisma.MarketOrderByWithRelationInput[];
    cursor?: Prisma.MarketWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MarketScalarFieldEnum | Prisma.MarketScalarFieldEnum[];
};
export type MarketFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    where?: Prisma.MarketWhereInput;
    orderBy?: Prisma.MarketOrderByWithRelationInput | Prisma.MarketOrderByWithRelationInput[];
    cursor?: Prisma.MarketWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MarketScalarFieldEnum | Prisma.MarketScalarFieldEnum[];
};
export type MarketCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MarketCreateInput, Prisma.MarketUncheckedCreateInput>;
};
export type MarketCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MarketCreateManyInput | Prisma.MarketCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MarketCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    data: Prisma.MarketCreateManyInput | Prisma.MarketCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MarketUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MarketUpdateInput, Prisma.MarketUncheckedUpdateInput>;
    where: Prisma.MarketWhereUniqueInput;
};
export type MarketUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MarketUpdateManyMutationInput, Prisma.MarketUncheckedUpdateManyInput>;
    where?: Prisma.MarketWhereInput;
    limit?: number;
};
export type MarketUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MarketUpdateManyMutationInput, Prisma.MarketUncheckedUpdateManyInput>;
    where?: Prisma.MarketWhereInput;
    limit?: number;
};
export type MarketUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    where: Prisma.MarketWhereUniqueInput;
    create: Prisma.XOR<Prisma.MarketCreateInput, Prisma.MarketUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MarketUpdateInput, Prisma.MarketUncheckedUpdateInput>;
};
export type MarketDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
    where: Prisma.MarketWhereUniqueInput;
};
export type MarketDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MarketWhereInput;
    limit?: number;
};
export type Market$pricesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelect<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    include?: Prisma.MarketPriceInclude<ExtArgs> | null;
    where?: Prisma.MarketPriceWhereInput;
    orderBy?: Prisma.MarketPriceOrderByWithRelationInput | Prisma.MarketPriceOrderByWithRelationInput[];
    cursor?: Prisma.MarketPriceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MarketPriceScalarFieldEnum | Prisma.MarketPriceScalarFieldEnum[];
};
export type MarketDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketSelect<ExtArgs> | null;
    omit?: Prisma.MarketOmit<ExtArgs> | null;
    include?: Prisma.MarketInclude<ExtArgs> | null;
};
export {};

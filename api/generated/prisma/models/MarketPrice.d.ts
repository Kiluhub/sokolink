import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MarketPriceModel = runtime.Types.Result.DefaultSelection<Prisma.$MarketPricePayload>;
export type AggregateMarketPrice = {
    _count: MarketPriceCountAggregateOutputType | null;
    _avg: MarketPriceAvgAggregateOutputType | null;
    _sum: MarketPriceSumAggregateOutputType | null;
    _min: MarketPriceMinAggregateOutputType | null;
    _max: MarketPriceMaxAggregateOutputType | null;
};
export type MarketPriceAvgAggregateOutputType = {
    price: runtime.Decimal | null;
};
export type MarketPriceSumAggregateOutputType = {
    price: runtime.Decimal | null;
};
export type MarketPriceMinAggregateOutputType = {
    id: string | null;
    produceId: string | null;
    marketId: string | null;
    price: runtime.Decimal | null;
    recordedAt: Date | null;
    source: string | null;
};
export type MarketPriceMaxAggregateOutputType = {
    id: string | null;
    produceId: string | null;
    marketId: string | null;
    price: runtime.Decimal | null;
    recordedAt: Date | null;
    source: string | null;
};
export type MarketPriceCountAggregateOutputType = {
    id: number;
    produceId: number;
    marketId: number;
    price: number;
    recordedAt: number;
    source: number;
    _all: number;
};
export type MarketPriceAvgAggregateInputType = {
    price?: true;
};
export type MarketPriceSumAggregateInputType = {
    price?: true;
};
export type MarketPriceMinAggregateInputType = {
    id?: true;
    produceId?: true;
    marketId?: true;
    price?: true;
    recordedAt?: true;
    source?: true;
};
export type MarketPriceMaxAggregateInputType = {
    id?: true;
    produceId?: true;
    marketId?: true;
    price?: true;
    recordedAt?: true;
    source?: true;
};
export type MarketPriceCountAggregateInputType = {
    id?: true;
    produceId?: true;
    marketId?: true;
    price?: true;
    recordedAt?: true;
    source?: true;
    _all?: true;
};
export type MarketPriceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MarketPriceWhereInput;
    orderBy?: Prisma.MarketPriceOrderByWithRelationInput | Prisma.MarketPriceOrderByWithRelationInput[];
    cursor?: Prisma.MarketPriceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MarketPriceCountAggregateInputType;
    _avg?: MarketPriceAvgAggregateInputType;
    _sum?: MarketPriceSumAggregateInputType;
    _min?: MarketPriceMinAggregateInputType;
    _max?: MarketPriceMaxAggregateInputType;
};
export type GetMarketPriceAggregateType<T extends MarketPriceAggregateArgs> = {
    [P in keyof T & keyof AggregateMarketPrice]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMarketPrice[P]> : Prisma.GetScalarType<T[P], AggregateMarketPrice[P]>;
};
export type MarketPriceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MarketPriceWhereInput;
    orderBy?: Prisma.MarketPriceOrderByWithAggregationInput | Prisma.MarketPriceOrderByWithAggregationInput[];
    by: Prisma.MarketPriceScalarFieldEnum[] | Prisma.MarketPriceScalarFieldEnum;
    having?: Prisma.MarketPriceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MarketPriceCountAggregateInputType | true;
    _avg?: MarketPriceAvgAggregateInputType;
    _sum?: MarketPriceSumAggregateInputType;
    _min?: MarketPriceMinAggregateInputType;
    _max?: MarketPriceMaxAggregateInputType;
};
export type MarketPriceGroupByOutputType = {
    id: string;
    produceId: string;
    marketId: string;
    price: runtime.Decimal;
    recordedAt: Date;
    source: string | null;
    _count: MarketPriceCountAggregateOutputType | null;
    _avg: MarketPriceAvgAggregateOutputType | null;
    _sum: MarketPriceSumAggregateOutputType | null;
    _min: MarketPriceMinAggregateOutputType | null;
    _max: MarketPriceMaxAggregateOutputType | null;
};
type GetMarketPriceGroupByPayload<T extends MarketPriceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MarketPriceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MarketPriceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MarketPriceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MarketPriceGroupByOutputType[P]>;
}>>;
export type MarketPriceWhereInput = {
    AND?: Prisma.MarketPriceWhereInput | Prisma.MarketPriceWhereInput[];
    OR?: Prisma.MarketPriceWhereInput[];
    NOT?: Prisma.MarketPriceWhereInput | Prisma.MarketPriceWhereInput[];
    id?: Prisma.StringFilter<"MarketPrice"> | string;
    produceId?: Prisma.StringFilter<"MarketPrice"> | string;
    marketId?: Prisma.StringFilter<"MarketPrice"> | string;
    price?: Prisma.DecimalFilter<"MarketPrice"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFilter<"MarketPrice"> | Date | string;
    source?: Prisma.StringNullableFilter<"MarketPrice"> | string | null;
    produce?: Prisma.XOR<Prisma.ProduceScalarRelationFilter, Prisma.ProduceWhereInput>;
    market?: Prisma.XOR<Prisma.MarketScalarRelationFilter, Prisma.MarketWhereInput>;
};
export type MarketPriceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    produceId?: Prisma.SortOrder;
    marketId?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    source?: Prisma.SortOrderInput | Prisma.SortOrder;
    produce?: Prisma.ProduceOrderByWithRelationInput;
    market?: Prisma.MarketOrderByWithRelationInput;
};
export type MarketPriceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.MarketPriceWhereInput | Prisma.MarketPriceWhereInput[];
    OR?: Prisma.MarketPriceWhereInput[];
    NOT?: Prisma.MarketPriceWhereInput | Prisma.MarketPriceWhereInput[];
    produceId?: Prisma.StringFilter<"MarketPrice"> | string;
    marketId?: Prisma.StringFilter<"MarketPrice"> | string;
    price?: Prisma.DecimalFilter<"MarketPrice"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFilter<"MarketPrice"> | Date | string;
    source?: Prisma.StringNullableFilter<"MarketPrice"> | string | null;
    produce?: Prisma.XOR<Prisma.ProduceScalarRelationFilter, Prisma.ProduceWhereInput>;
    market?: Prisma.XOR<Prisma.MarketScalarRelationFilter, Prisma.MarketWhereInput>;
}, "id">;
export type MarketPriceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    produceId?: Prisma.SortOrder;
    marketId?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    source?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.MarketPriceCountOrderByAggregateInput;
    _avg?: Prisma.MarketPriceAvgOrderByAggregateInput;
    _max?: Prisma.MarketPriceMaxOrderByAggregateInput;
    _min?: Prisma.MarketPriceMinOrderByAggregateInput;
    _sum?: Prisma.MarketPriceSumOrderByAggregateInput;
};
export type MarketPriceScalarWhereWithAggregatesInput = {
    AND?: Prisma.MarketPriceScalarWhereWithAggregatesInput | Prisma.MarketPriceScalarWhereWithAggregatesInput[];
    OR?: Prisma.MarketPriceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MarketPriceScalarWhereWithAggregatesInput | Prisma.MarketPriceScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"MarketPrice"> | string;
    produceId?: Prisma.StringWithAggregatesFilter<"MarketPrice"> | string;
    marketId?: Prisma.StringWithAggregatesFilter<"MarketPrice"> | string;
    price?: Prisma.DecimalWithAggregatesFilter<"MarketPrice"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeWithAggregatesFilter<"MarketPrice"> | Date | string;
    source?: Prisma.StringNullableWithAggregatesFilter<"MarketPrice"> | string | null;
};
export type MarketPriceCreateInput = {
    id?: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
    produce: Prisma.ProduceCreateNestedOneWithoutMarketPricesInput;
    market: Prisma.MarketCreateNestedOneWithoutPricesInput;
};
export type MarketPriceUncheckedCreateInput = {
    id?: string;
    produceId: string;
    marketId: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
};
export type MarketPriceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    produce?: Prisma.ProduceUpdateOneRequiredWithoutMarketPricesNestedInput;
    market?: Prisma.MarketUpdateOneRequiredWithoutPricesNestedInput;
};
export type MarketPriceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    produceId?: Prisma.StringFieldUpdateOperationsInput | string;
    marketId?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MarketPriceCreateManyInput = {
    id?: string;
    produceId: string;
    marketId: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
};
export type MarketPriceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MarketPriceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    produceId?: Prisma.StringFieldUpdateOperationsInput | string;
    marketId?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MarketPriceListRelationFilter = {
    every?: Prisma.MarketPriceWhereInput;
    some?: Prisma.MarketPriceWhereInput;
    none?: Prisma.MarketPriceWhereInput;
};
export type MarketPriceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MarketPriceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    produceId?: Prisma.SortOrder;
    marketId?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
};
export type MarketPriceAvgOrderByAggregateInput = {
    price?: Prisma.SortOrder;
};
export type MarketPriceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    produceId?: Prisma.SortOrder;
    marketId?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
};
export type MarketPriceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    produceId?: Prisma.SortOrder;
    marketId?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    recordedAt?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
};
export type MarketPriceSumOrderByAggregateInput = {
    price?: Prisma.SortOrder;
};
export type MarketPriceCreateNestedManyWithoutProduceInput = {
    create?: Prisma.XOR<Prisma.MarketPriceCreateWithoutProduceInput, Prisma.MarketPriceUncheckedCreateWithoutProduceInput> | Prisma.MarketPriceCreateWithoutProduceInput[] | Prisma.MarketPriceUncheckedCreateWithoutProduceInput[];
    connectOrCreate?: Prisma.MarketPriceCreateOrConnectWithoutProduceInput | Prisma.MarketPriceCreateOrConnectWithoutProduceInput[];
    createMany?: Prisma.MarketPriceCreateManyProduceInputEnvelope;
    connect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
};
export type MarketPriceUncheckedCreateNestedManyWithoutProduceInput = {
    create?: Prisma.XOR<Prisma.MarketPriceCreateWithoutProduceInput, Prisma.MarketPriceUncheckedCreateWithoutProduceInput> | Prisma.MarketPriceCreateWithoutProduceInput[] | Prisma.MarketPriceUncheckedCreateWithoutProduceInput[];
    connectOrCreate?: Prisma.MarketPriceCreateOrConnectWithoutProduceInput | Prisma.MarketPriceCreateOrConnectWithoutProduceInput[];
    createMany?: Prisma.MarketPriceCreateManyProduceInputEnvelope;
    connect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
};
export type MarketPriceUpdateManyWithoutProduceNestedInput = {
    create?: Prisma.XOR<Prisma.MarketPriceCreateWithoutProduceInput, Prisma.MarketPriceUncheckedCreateWithoutProduceInput> | Prisma.MarketPriceCreateWithoutProduceInput[] | Prisma.MarketPriceUncheckedCreateWithoutProduceInput[];
    connectOrCreate?: Prisma.MarketPriceCreateOrConnectWithoutProduceInput | Prisma.MarketPriceCreateOrConnectWithoutProduceInput[];
    upsert?: Prisma.MarketPriceUpsertWithWhereUniqueWithoutProduceInput | Prisma.MarketPriceUpsertWithWhereUniqueWithoutProduceInput[];
    createMany?: Prisma.MarketPriceCreateManyProduceInputEnvelope;
    set?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    disconnect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    delete?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    connect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    update?: Prisma.MarketPriceUpdateWithWhereUniqueWithoutProduceInput | Prisma.MarketPriceUpdateWithWhereUniqueWithoutProduceInput[];
    updateMany?: Prisma.MarketPriceUpdateManyWithWhereWithoutProduceInput | Prisma.MarketPriceUpdateManyWithWhereWithoutProduceInput[];
    deleteMany?: Prisma.MarketPriceScalarWhereInput | Prisma.MarketPriceScalarWhereInput[];
};
export type MarketPriceUncheckedUpdateManyWithoutProduceNestedInput = {
    create?: Prisma.XOR<Prisma.MarketPriceCreateWithoutProduceInput, Prisma.MarketPriceUncheckedCreateWithoutProduceInput> | Prisma.MarketPriceCreateWithoutProduceInput[] | Prisma.MarketPriceUncheckedCreateWithoutProduceInput[];
    connectOrCreate?: Prisma.MarketPriceCreateOrConnectWithoutProduceInput | Prisma.MarketPriceCreateOrConnectWithoutProduceInput[];
    upsert?: Prisma.MarketPriceUpsertWithWhereUniqueWithoutProduceInput | Prisma.MarketPriceUpsertWithWhereUniqueWithoutProduceInput[];
    createMany?: Prisma.MarketPriceCreateManyProduceInputEnvelope;
    set?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    disconnect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    delete?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    connect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    update?: Prisma.MarketPriceUpdateWithWhereUniqueWithoutProduceInput | Prisma.MarketPriceUpdateWithWhereUniqueWithoutProduceInput[];
    updateMany?: Prisma.MarketPriceUpdateManyWithWhereWithoutProduceInput | Prisma.MarketPriceUpdateManyWithWhereWithoutProduceInput[];
    deleteMany?: Prisma.MarketPriceScalarWhereInput | Prisma.MarketPriceScalarWhereInput[];
};
export type MarketPriceCreateNestedManyWithoutMarketInput = {
    create?: Prisma.XOR<Prisma.MarketPriceCreateWithoutMarketInput, Prisma.MarketPriceUncheckedCreateWithoutMarketInput> | Prisma.MarketPriceCreateWithoutMarketInput[] | Prisma.MarketPriceUncheckedCreateWithoutMarketInput[];
    connectOrCreate?: Prisma.MarketPriceCreateOrConnectWithoutMarketInput | Prisma.MarketPriceCreateOrConnectWithoutMarketInput[];
    createMany?: Prisma.MarketPriceCreateManyMarketInputEnvelope;
    connect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
};
export type MarketPriceUncheckedCreateNestedManyWithoutMarketInput = {
    create?: Prisma.XOR<Prisma.MarketPriceCreateWithoutMarketInput, Prisma.MarketPriceUncheckedCreateWithoutMarketInput> | Prisma.MarketPriceCreateWithoutMarketInput[] | Prisma.MarketPriceUncheckedCreateWithoutMarketInput[];
    connectOrCreate?: Prisma.MarketPriceCreateOrConnectWithoutMarketInput | Prisma.MarketPriceCreateOrConnectWithoutMarketInput[];
    createMany?: Prisma.MarketPriceCreateManyMarketInputEnvelope;
    connect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
};
export type MarketPriceUpdateManyWithoutMarketNestedInput = {
    create?: Prisma.XOR<Prisma.MarketPriceCreateWithoutMarketInput, Prisma.MarketPriceUncheckedCreateWithoutMarketInput> | Prisma.MarketPriceCreateWithoutMarketInput[] | Prisma.MarketPriceUncheckedCreateWithoutMarketInput[];
    connectOrCreate?: Prisma.MarketPriceCreateOrConnectWithoutMarketInput | Prisma.MarketPriceCreateOrConnectWithoutMarketInput[];
    upsert?: Prisma.MarketPriceUpsertWithWhereUniqueWithoutMarketInput | Prisma.MarketPriceUpsertWithWhereUniqueWithoutMarketInput[];
    createMany?: Prisma.MarketPriceCreateManyMarketInputEnvelope;
    set?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    disconnect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    delete?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    connect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    update?: Prisma.MarketPriceUpdateWithWhereUniqueWithoutMarketInput | Prisma.MarketPriceUpdateWithWhereUniqueWithoutMarketInput[];
    updateMany?: Prisma.MarketPriceUpdateManyWithWhereWithoutMarketInput | Prisma.MarketPriceUpdateManyWithWhereWithoutMarketInput[];
    deleteMany?: Prisma.MarketPriceScalarWhereInput | Prisma.MarketPriceScalarWhereInput[];
};
export type MarketPriceUncheckedUpdateManyWithoutMarketNestedInput = {
    create?: Prisma.XOR<Prisma.MarketPriceCreateWithoutMarketInput, Prisma.MarketPriceUncheckedCreateWithoutMarketInput> | Prisma.MarketPriceCreateWithoutMarketInput[] | Prisma.MarketPriceUncheckedCreateWithoutMarketInput[];
    connectOrCreate?: Prisma.MarketPriceCreateOrConnectWithoutMarketInput | Prisma.MarketPriceCreateOrConnectWithoutMarketInput[];
    upsert?: Prisma.MarketPriceUpsertWithWhereUniqueWithoutMarketInput | Prisma.MarketPriceUpsertWithWhereUniqueWithoutMarketInput[];
    createMany?: Prisma.MarketPriceCreateManyMarketInputEnvelope;
    set?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    disconnect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    delete?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    connect?: Prisma.MarketPriceWhereUniqueInput | Prisma.MarketPriceWhereUniqueInput[];
    update?: Prisma.MarketPriceUpdateWithWhereUniqueWithoutMarketInput | Prisma.MarketPriceUpdateWithWhereUniqueWithoutMarketInput[];
    updateMany?: Prisma.MarketPriceUpdateManyWithWhereWithoutMarketInput | Prisma.MarketPriceUpdateManyWithWhereWithoutMarketInput[];
    deleteMany?: Prisma.MarketPriceScalarWhereInput | Prisma.MarketPriceScalarWhereInput[];
};
export type MarketPriceCreateWithoutProduceInput = {
    id?: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
    market: Prisma.MarketCreateNestedOneWithoutPricesInput;
};
export type MarketPriceUncheckedCreateWithoutProduceInput = {
    id?: string;
    marketId: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
};
export type MarketPriceCreateOrConnectWithoutProduceInput = {
    where: Prisma.MarketPriceWhereUniqueInput;
    create: Prisma.XOR<Prisma.MarketPriceCreateWithoutProduceInput, Prisma.MarketPriceUncheckedCreateWithoutProduceInput>;
};
export type MarketPriceCreateManyProduceInputEnvelope = {
    data: Prisma.MarketPriceCreateManyProduceInput | Prisma.MarketPriceCreateManyProduceInput[];
    skipDuplicates?: boolean;
};
export type MarketPriceUpsertWithWhereUniqueWithoutProduceInput = {
    where: Prisma.MarketPriceWhereUniqueInput;
    update: Prisma.XOR<Prisma.MarketPriceUpdateWithoutProduceInput, Prisma.MarketPriceUncheckedUpdateWithoutProduceInput>;
    create: Prisma.XOR<Prisma.MarketPriceCreateWithoutProduceInput, Prisma.MarketPriceUncheckedCreateWithoutProduceInput>;
};
export type MarketPriceUpdateWithWhereUniqueWithoutProduceInput = {
    where: Prisma.MarketPriceWhereUniqueInput;
    data: Prisma.XOR<Prisma.MarketPriceUpdateWithoutProduceInput, Prisma.MarketPriceUncheckedUpdateWithoutProduceInput>;
};
export type MarketPriceUpdateManyWithWhereWithoutProduceInput = {
    where: Prisma.MarketPriceScalarWhereInput;
    data: Prisma.XOR<Prisma.MarketPriceUpdateManyMutationInput, Prisma.MarketPriceUncheckedUpdateManyWithoutProduceInput>;
};
export type MarketPriceScalarWhereInput = {
    AND?: Prisma.MarketPriceScalarWhereInput | Prisma.MarketPriceScalarWhereInput[];
    OR?: Prisma.MarketPriceScalarWhereInput[];
    NOT?: Prisma.MarketPriceScalarWhereInput | Prisma.MarketPriceScalarWhereInput[];
    id?: Prisma.StringFilter<"MarketPrice"> | string;
    produceId?: Prisma.StringFilter<"MarketPrice"> | string;
    marketId?: Prisma.StringFilter<"MarketPrice"> | string;
    price?: Prisma.DecimalFilter<"MarketPrice"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFilter<"MarketPrice"> | Date | string;
    source?: Prisma.StringNullableFilter<"MarketPrice"> | string | null;
};
export type MarketPriceCreateWithoutMarketInput = {
    id?: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
    produce: Prisma.ProduceCreateNestedOneWithoutMarketPricesInput;
};
export type MarketPriceUncheckedCreateWithoutMarketInput = {
    id?: string;
    produceId: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
};
export type MarketPriceCreateOrConnectWithoutMarketInput = {
    where: Prisma.MarketPriceWhereUniqueInput;
    create: Prisma.XOR<Prisma.MarketPriceCreateWithoutMarketInput, Prisma.MarketPriceUncheckedCreateWithoutMarketInput>;
};
export type MarketPriceCreateManyMarketInputEnvelope = {
    data: Prisma.MarketPriceCreateManyMarketInput | Prisma.MarketPriceCreateManyMarketInput[];
    skipDuplicates?: boolean;
};
export type MarketPriceUpsertWithWhereUniqueWithoutMarketInput = {
    where: Prisma.MarketPriceWhereUniqueInput;
    update: Prisma.XOR<Prisma.MarketPriceUpdateWithoutMarketInput, Prisma.MarketPriceUncheckedUpdateWithoutMarketInput>;
    create: Prisma.XOR<Prisma.MarketPriceCreateWithoutMarketInput, Prisma.MarketPriceUncheckedCreateWithoutMarketInput>;
};
export type MarketPriceUpdateWithWhereUniqueWithoutMarketInput = {
    where: Prisma.MarketPriceWhereUniqueInput;
    data: Prisma.XOR<Prisma.MarketPriceUpdateWithoutMarketInput, Prisma.MarketPriceUncheckedUpdateWithoutMarketInput>;
};
export type MarketPriceUpdateManyWithWhereWithoutMarketInput = {
    where: Prisma.MarketPriceScalarWhereInput;
    data: Prisma.XOR<Prisma.MarketPriceUpdateManyMutationInput, Prisma.MarketPriceUncheckedUpdateManyWithoutMarketInput>;
};
export type MarketPriceCreateManyProduceInput = {
    id?: string;
    marketId: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
};
export type MarketPriceUpdateWithoutProduceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    market?: Prisma.MarketUpdateOneRequiredWithoutPricesNestedInput;
};
export type MarketPriceUncheckedUpdateWithoutProduceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    marketId?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MarketPriceUncheckedUpdateManyWithoutProduceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    marketId?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MarketPriceCreateManyMarketInput = {
    id?: string;
    produceId: string;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Date | string;
    source?: string | null;
};
export type MarketPriceUpdateWithoutMarketInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    produce?: Prisma.ProduceUpdateOneRequiredWithoutMarketPricesNestedInput;
};
export type MarketPriceUncheckedUpdateWithoutMarketInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    produceId?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MarketPriceUncheckedUpdateManyWithoutMarketInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    produceId?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    recordedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    source?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type MarketPriceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    produceId?: boolean;
    marketId?: boolean;
    price?: boolean;
    recordedAt?: boolean;
    source?: boolean;
    produce?: boolean | Prisma.ProduceDefaultArgs<ExtArgs>;
    market?: boolean | Prisma.MarketDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["marketPrice"]>;
export type MarketPriceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    produceId?: boolean;
    marketId?: boolean;
    price?: boolean;
    recordedAt?: boolean;
    source?: boolean;
    produce?: boolean | Prisma.ProduceDefaultArgs<ExtArgs>;
    market?: boolean | Prisma.MarketDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["marketPrice"]>;
export type MarketPriceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    produceId?: boolean;
    marketId?: boolean;
    price?: boolean;
    recordedAt?: boolean;
    source?: boolean;
    produce?: boolean | Prisma.ProduceDefaultArgs<ExtArgs>;
    market?: boolean | Prisma.MarketDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["marketPrice"]>;
export type MarketPriceSelectScalar = {
    id?: boolean;
    produceId?: boolean;
    marketId?: boolean;
    price?: boolean;
    recordedAt?: boolean;
    source?: boolean;
};
export type MarketPriceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "produceId" | "marketId" | "price" | "recordedAt" | "source", ExtArgs["result"]["marketPrice"]>;
export type MarketPriceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    produce?: boolean | Prisma.ProduceDefaultArgs<ExtArgs>;
    market?: boolean | Prisma.MarketDefaultArgs<ExtArgs>;
};
export type MarketPriceIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    produce?: boolean | Prisma.ProduceDefaultArgs<ExtArgs>;
    market?: boolean | Prisma.MarketDefaultArgs<ExtArgs>;
};
export type MarketPriceIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    produce?: boolean | Prisma.ProduceDefaultArgs<ExtArgs>;
    market?: boolean | Prisma.MarketDefaultArgs<ExtArgs>;
};
export type $MarketPricePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MarketPrice";
    objects: {
        produce: Prisma.$ProducePayload<ExtArgs>;
        market: Prisma.$MarketPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        produceId: string;
        marketId: string;
        price: runtime.Decimal;
        recordedAt: Date;
        source: string | null;
    }, ExtArgs["result"]["marketPrice"]>;
    composites: {};
};
export type MarketPriceGetPayload<S extends boolean | null | undefined | MarketPriceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MarketPricePayload, S>;
export type MarketPriceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MarketPriceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MarketPriceCountAggregateInputType | true;
};
export interface MarketPriceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MarketPrice'];
        meta: {
            name: 'MarketPrice';
        };
    };
    findUnique<T extends MarketPriceFindUniqueArgs>(args: Prisma.SelectSubset<T, MarketPriceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MarketPriceClient<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MarketPriceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MarketPriceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MarketPriceClient<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MarketPriceFindFirstArgs>(args?: Prisma.SelectSubset<T, MarketPriceFindFirstArgs<ExtArgs>>): Prisma.Prisma__MarketPriceClient<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MarketPriceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MarketPriceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MarketPriceClient<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MarketPriceFindManyArgs>(args?: Prisma.SelectSubset<T, MarketPriceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MarketPriceCreateArgs>(args: Prisma.SelectSubset<T, MarketPriceCreateArgs<ExtArgs>>): Prisma.Prisma__MarketPriceClient<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MarketPriceCreateManyArgs>(args?: Prisma.SelectSubset<T, MarketPriceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MarketPriceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MarketPriceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MarketPriceDeleteArgs>(args: Prisma.SelectSubset<T, MarketPriceDeleteArgs<ExtArgs>>): Prisma.Prisma__MarketPriceClient<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MarketPriceUpdateArgs>(args: Prisma.SelectSubset<T, MarketPriceUpdateArgs<ExtArgs>>): Prisma.Prisma__MarketPriceClient<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MarketPriceDeleteManyArgs>(args?: Prisma.SelectSubset<T, MarketPriceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MarketPriceUpdateManyArgs>(args: Prisma.SelectSubset<T, MarketPriceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MarketPriceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MarketPriceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MarketPriceUpsertArgs>(args: Prisma.SelectSubset<T, MarketPriceUpsertArgs<ExtArgs>>): Prisma.Prisma__MarketPriceClient<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MarketPriceCountArgs>(args?: Prisma.Subset<T, MarketPriceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MarketPriceCountAggregateOutputType> : number>;
    aggregate<T extends MarketPriceAggregateArgs>(args: Prisma.Subset<T, MarketPriceAggregateArgs>): Prisma.PrismaPromise<GetMarketPriceAggregateType<T>>;
    groupBy<T extends MarketPriceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MarketPriceGroupByArgs['orderBy'];
    } : {
        orderBy?: MarketPriceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MarketPriceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMarketPriceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MarketPriceFieldRefs;
}
export interface Prisma__MarketPriceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    produce<T extends Prisma.ProduceDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProduceDefaultArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    market<T extends Prisma.MarketDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MarketDefaultArgs<ExtArgs>>): Prisma.Prisma__MarketClient<runtime.Types.Result.GetResult<Prisma.$MarketPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MarketPriceFieldRefs {
    readonly id: Prisma.FieldRef<"MarketPrice", 'String'>;
    readonly produceId: Prisma.FieldRef<"MarketPrice", 'String'>;
    readonly marketId: Prisma.FieldRef<"MarketPrice", 'String'>;
    readonly price: Prisma.FieldRef<"MarketPrice", 'Decimal'>;
    readonly recordedAt: Prisma.FieldRef<"MarketPrice", 'DateTime'>;
    readonly source: Prisma.FieldRef<"MarketPrice", 'String'>;
}
export type MarketPriceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelect<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    include?: Prisma.MarketPriceInclude<ExtArgs> | null;
    where: Prisma.MarketPriceWhereUniqueInput;
};
export type MarketPriceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelect<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    include?: Prisma.MarketPriceInclude<ExtArgs> | null;
    where: Prisma.MarketPriceWhereUniqueInput;
};
export type MarketPriceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MarketPriceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MarketPriceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MarketPriceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelect<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    include?: Prisma.MarketPriceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MarketPriceCreateInput, Prisma.MarketPriceUncheckedCreateInput>;
};
export type MarketPriceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MarketPriceCreateManyInput | Prisma.MarketPriceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MarketPriceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    data: Prisma.MarketPriceCreateManyInput | Prisma.MarketPriceCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MarketPriceIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MarketPriceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelect<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    include?: Prisma.MarketPriceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MarketPriceUpdateInput, Prisma.MarketPriceUncheckedUpdateInput>;
    where: Prisma.MarketPriceWhereUniqueInput;
};
export type MarketPriceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MarketPriceUpdateManyMutationInput, Prisma.MarketPriceUncheckedUpdateManyInput>;
    where?: Prisma.MarketPriceWhereInput;
    limit?: number;
};
export type MarketPriceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MarketPriceUpdateManyMutationInput, Prisma.MarketPriceUncheckedUpdateManyInput>;
    where?: Prisma.MarketPriceWhereInput;
    limit?: number;
    include?: Prisma.MarketPriceIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MarketPriceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelect<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    include?: Prisma.MarketPriceInclude<ExtArgs> | null;
    where: Prisma.MarketPriceWhereUniqueInput;
    create: Prisma.XOR<Prisma.MarketPriceCreateInput, Prisma.MarketPriceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MarketPriceUpdateInput, Prisma.MarketPriceUncheckedUpdateInput>;
};
export type MarketPriceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelect<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    include?: Prisma.MarketPriceInclude<ExtArgs> | null;
    where: Prisma.MarketPriceWhereUniqueInput;
};
export type MarketPriceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MarketPriceWhereInput;
    limit?: number;
};
export type MarketPriceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MarketPriceSelect<ExtArgs> | null;
    omit?: Prisma.MarketPriceOmit<ExtArgs> | null;
    include?: Prisma.MarketPriceInclude<ExtArgs> | null;
};
export {};

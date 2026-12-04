import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ProduceModel = runtime.Types.Result.DefaultSelection<Prisma.$ProducePayload>;
export type AggregateProduce = {
    _count: ProduceCountAggregateOutputType | null;
    _avg: ProduceAvgAggregateOutputType | null;
    _sum: ProduceSumAggregateOutputType | null;
    _min: ProduceMinAggregateOutputType | null;
    _max: ProduceMaxAggregateOutputType | null;
};
export type ProduceAvgAggregateOutputType = {
    price: runtime.Decimal | null;
    quantity: number | null;
};
export type ProduceSumAggregateOutputType = {
    price: runtime.Decimal | null;
    quantity: number | null;
};
export type ProduceMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    price: runtime.Decimal | null;
    quantity: number | null;
    unit: string | null;
    location: string | null;
    imageUrl: string | null;
    isAvailable: boolean | null;
    farmerId: string | null;
    categoryId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProduceMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    price: runtime.Decimal | null;
    quantity: number | null;
    unit: string | null;
    location: string | null;
    imageUrl: string | null;
    isAvailable: boolean | null;
    farmerId: string | null;
    categoryId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProduceCountAggregateOutputType = {
    id: number;
    name: number;
    description: number;
    price: number;
    quantity: number;
    unit: number;
    location: number;
    imageUrl: number;
    isAvailable: number;
    farmerId: number;
    categoryId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ProduceAvgAggregateInputType = {
    price?: true;
    quantity?: true;
};
export type ProduceSumAggregateInputType = {
    price?: true;
    quantity?: true;
};
export type ProduceMinAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    price?: true;
    quantity?: true;
    unit?: true;
    location?: true;
    imageUrl?: true;
    isAvailable?: true;
    farmerId?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProduceMaxAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    price?: true;
    quantity?: true;
    unit?: true;
    location?: true;
    imageUrl?: true;
    isAvailable?: true;
    farmerId?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProduceCountAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    price?: true;
    quantity?: true;
    unit?: true;
    location?: true;
    imageUrl?: true;
    isAvailable?: true;
    farmerId?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ProduceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProduceWhereInput;
    orderBy?: Prisma.ProduceOrderByWithRelationInput | Prisma.ProduceOrderByWithRelationInput[];
    cursor?: Prisma.ProduceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProduceCountAggregateInputType;
    _avg?: ProduceAvgAggregateInputType;
    _sum?: ProduceSumAggregateInputType;
    _min?: ProduceMinAggregateInputType;
    _max?: ProduceMaxAggregateInputType;
};
export type GetProduceAggregateType<T extends ProduceAggregateArgs> = {
    [P in keyof T & keyof AggregateProduce]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProduce[P]> : Prisma.GetScalarType<T[P], AggregateProduce[P]>;
};
export type ProduceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProduceWhereInput;
    orderBy?: Prisma.ProduceOrderByWithAggregationInput | Prisma.ProduceOrderByWithAggregationInput[];
    by: Prisma.ProduceScalarFieldEnum[] | Prisma.ProduceScalarFieldEnum;
    having?: Prisma.ProduceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProduceCountAggregateInputType | true;
    _avg?: ProduceAvgAggregateInputType;
    _sum?: ProduceSumAggregateInputType;
    _min?: ProduceMinAggregateInputType;
    _max?: ProduceMaxAggregateInputType;
};
export type ProduceGroupByOutputType = {
    id: string;
    name: string;
    description: string | null;
    price: runtime.Decimal;
    quantity: number;
    unit: string;
    location: string;
    imageUrl: string | null;
    isAvailable: boolean;
    farmerId: string;
    categoryId: string;
    createdAt: Date;
    updatedAt: Date;
    _count: ProduceCountAggregateOutputType | null;
    _avg: ProduceAvgAggregateOutputType | null;
    _sum: ProduceSumAggregateOutputType | null;
    _min: ProduceMinAggregateOutputType | null;
    _max: ProduceMaxAggregateOutputType | null;
};
type GetProduceGroupByPayload<T extends ProduceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProduceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProduceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProduceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProduceGroupByOutputType[P]>;
}>>;
export type ProduceWhereInput = {
    AND?: Prisma.ProduceWhereInput | Prisma.ProduceWhereInput[];
    OR?: Prisma.ProduceWhereInput[];
    NOT?: Prisma.ProduceWhereInput | Prisma.ProduceWhereInput[];
    id?: Prisma.StringFilter<"Produce"> | string;
    name?: Prisma.StringFilter<"Produce"> | string;
    description?: Prisma.StringNullableFilter<"Produce"> | string | null;
    price?: Prisma.DecimalFilter<"Produce"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFilter<"Produce"> | number;
    unit?: Prisma.StringFilter<"Produce"> | string;
    location?: Prisma.StringFilter<"Produce"> | string;
    imageUrl?: Prisma.StringNullableFilter<"Produce"> | string | null;
    isAvailable?: Prisma.BoolFilter<"Produce"> | boolean;
    farmerId?: Prisma.StringFilter<"Produce"> | string;
    categoryId?: Prisma.StringFilter<"Produce"> | string;
    createdAt?: Prisma.DateTimeFilter<"Produce"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Produce"> | Date | string;
    farmer?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    category?: Prisma.XOR<Prisma.CategoryScalarRelationFilter, Prisma.CategoryWhereInput>;
    orderItems?: Prisma.OrderItemListRelationFilter;
    marketPrices?: Prisma.MarketPriceListRelationFilter;
};
export type ProduceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    isAvailable?: Prisma.SortOrder;
    farmerId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    farmer?: Prisma.UserOrderByWithRelationInput;
    category?: Prisma.CategoryOrderByWithRelationInput;
    orderItems?: Prisma.OrderItemOrderByRelationAggregateInput;
    marketPrices?: Prisma.MarketPriceOrderByRelationAggregateInput;
};
export type ProduceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ProduceWhereInput | Prisma.ProduceWhereInput[];
    OR?: Prisma.ProduceWhereInput[];
    NOT?: Prisma.ProduceWhereInput | Prisma.ProduceWhereInput[];
    name?: Prisma.StringFilter<"Produce"> | string;
    description?: Prisma.StringNullableFilter<"Produce"> | string | null;
    price?: Prisma.DecimalFilter<"Produce"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFilter<"Produce"> | number;
    unit?: Prisma.StringFilter<"Produce"> | string;
    location?: Prisma.StringFilter<"Produce"> | string;
    imageUrl?: Prisma.StringNullableFilter<"Produce"> | string | null;
    isAvailable?: Prisma.BoolFilter<"Produce"> | boolean;
    farmerId?: Prisma.StringFilter<"Produce"> | string;
    categoryId?: Prisma.StringFilter<"Produce"> | string;
    createdAt?: Prisma.DateTimeFilter<"Produce"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Produce"> | Date | string;
    farmer?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    category?: Prisma.XOR<Prisma.CategoryScalarRelationFilter, Prisma.CategoryWhereInput>;
    orderItems?: Prisma.OrderItemListRelationFilter;
    marketPrices?: Prisma.MarketPriceListRelationFilter;
}, "id">;
export type ProduceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    isAvailable?: Prisma.SortOrder;
    farmerId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ProduceCountOrderByAggregateInput;
    _avg?: Prisma.ProduceAvgOrderByAggregateInput;
    _max?: Prisma.ProduceMaxOrderByAggregateInput;
    _min?: Prisma.ProduceMinOrderByAggregateInput;
    _sum?: Prisma.ProduceSumOrderByAggregateInput;
};
export type ProduceScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProduceScalarWhereWithAggregatesInput | Prisma.ProduceScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProduceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProduceScalarWhereWithAggregatesInput | Prisma.ProduceScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Produce"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Produce"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Produce"> | string | null;
    price?: Prisma.DecimalWithAggregatesFilter<"Produce"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntWithAggregatesFilter<"Produce"> | number;
    unit?: Prisma.StringWithAggregatesFilter<"Produce"> | string;
    location?: Prisma.StringWithAggregatesFilter<"Produce"> | string;
    imageUrl?: Prisma.StringNullableWithAggregatesFilter<"Produce"> | string | null;
    isAvailable?: Prisma.BoolWithAggregatesFilter<"Produce"> | boolean;
    farmerId?: Prisma.StringWithAggregatesFilter<"Produce"> | string;
    categoryId?: Prisma.StringWithAggregatesFilter<"Produce"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Produce"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Produce"> | Date | string;
};
export type ProduceCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    farmer: Prisma.UserCreateNestedOneWithoutProducesInput;
    category: Prisma.CategoryCreateNestedOneWithoutProducesInput;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutProduceInput;
    marketPrices?: Prisma.MarketPriceCreateNestedManyWithoutProduceInput;
};
export type ProduceUncheckedCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    farmerId: string;
    categoryId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutProduceInput;
    marketPrices?: Prisma.MarketPriceUncheckedCreateNestedManyWithoutProduceInput;
};
export type ProduceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    farmer?: Prisma.UserUpdateOneRequiredWithoutProducesNestedInput;
    category?: Prisma.CategoryUpdateOneRequiredWithoutProducesNestedInput;
    orderItems?: Prisma.OrderItemUpdateManyWithoutProduceNestedInput;
    marketPrices?: Prisma.MarketPriceUpdateManyWithoutProduceNestedInput;
};
export type ProduceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    farmerId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutProduceNestedInput;
    marketPrices?: Prisma.MarketPriceUncheckedUpdateManyWithoutProduceNestedInput;
};
export type ProduceCreateManyInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    farmerId: string;
    categoryId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProduceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProduceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    farmerId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProduceListRelationFilter = {
    every?: Prisma.ProduceWhereInput;
    some?: Prisma.ProduceWhereInput;
    none?: Prisma.ProduceWhereInput;
};
export type ProduceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ProduceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    isAvailable?: Prisma.SortOrder;
    farmerId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProduceAvgOrderByAggregateInput = {
    price?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
};
export type ProduceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    isAvailable?: Prisma.SortOrder;
    farmerId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProduceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    imageUrl?: Prisma.SortOrder;
    isAvailable?: Prisma.SortOrder;
    farmerId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProduceSumOrderByAggregateInput = {
    price?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
};
export type ProduceScalarRelationFilter = {
    is?: Prisma.ProduceWhereInput;
    isNot?: Prisma.ProduceWhereInput;
};
export type ProduceCreateNestedManyWithoutFarmerInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutFarmerInput, Prisma.ProduceUncheckedCreateWithoutFarmerInput> | Prisma.ProduceCreateWithoutFarmerInput[] | Prisma.ProduceUncheckedCreateWithoutFarmerInput[];
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutFarmerInput | Prisma.ProduceCreateOrConnectWithoutFarmerInput[];
    createMany?: Prisma.ProduceCreateManyFarmerInputEnvelope;
    connect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
};
export type ProduceUncheckedCreateNestedManyWithoutFarmerInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutFarmerInput, Prisma.ProduceUncheckedCreateWithoutFarmerInput> | Prisma.ProduceCreateWithoutFarmerInput[] | Prisma.ProduceUncheckedCreateWithoutFarmerInput[];
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutFarmerInput | Prisma.ProduceCreateOrConnectWithoutFarmerInput[];
    createMany?: Prisma.ProduceCreateManyFarmerInputEnvelope;
    connect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
};
export type ProduceUpdateManyWithoutFarmerNestedInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutFarmerInput, Prisma.ProduceUncheckedCreateWithoutFarmerInput> | Prisma.ProduceCreateWithoutFarmerInput[] | Prisma.ProduceUncheckedCreateWithoutFarmerInput[];
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutFarmerInput | Prisma.ProduceCreateOrConnectWithoutFarmerInput[];
    upsert?: Prisma.ProduceUpsertWithWhereUniqueWithoutFarmerInput | Prisma.ProduceUpsertWithWhereUniqueWithoutFarmerInput[];
    createMany?: Prisma.ProduceCreateManyFarmerInputEnvelope;
    set?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    disconnect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    delete?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    connect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    update?: Prisma.ProduceUpdateWithWhereUniqueWithoutFarmerInput | Prisma.ProduceUpdateWithWhereUniqueWithoutFarmerInput[];
    updateMany?: Prisma.ProduceUpdateManyWithWhereWithoutFarmerInput | Prisma.ProduceUpdateManyWithWhereWithoutFarmerInput[];
    deleteMany?: Prisma.ProduceScalarWhereInput | Prisma.ProduceScalarWhereInput[];
};
export type ProduceUncheckedUpdateManyWithoutFarmerNestedInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutFarmerInput, Prisma.ProduceUncheckedCreateWithoutFarmerInput> | Prisma.ProduceCreateWithoutFarmerInput[] | Prisma.ProduceUncheckedCreateWithoutFarmerInput[];
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutFarmerInput | Prisma.ProduceCreateOrConnectWithoutFarmerInput[];
    upsert?: Prisma.ProduceUpsertWithWhereUniqueWithoutFarmerInput | Prisma.ProduceUpsertWithWhereUniqueWithoutFarmerInput[];
    createMany?: Prisma.ProduceCreateManyFarmerInputEnvelope;
    set?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    disconnect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    delete?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    connect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    update?: Prisma.ProduceUpdateWithWhereUniqueWithoutFarmerInput | Prisma.ProduceUpdateWithWhereUniqueWithoutFarmerInput[];
    updateMany?: Prisma.ProduceUpdateManyWithWhereWithoutFarmerInput | Prisma.ProduceUpdateManyWithWhereWithoutFarmerInput[];
    deleteMany?: Prisma.ProduceScalarWhereInput | Prisma.ProduceScalarWhereInput[];
};
export type ProduceCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutCategoryInput, Prisma.ProduceUncheckedCreateWithoutCategoryInput> | Prisma.ProduceCreateWithoutCategoryInput[] | Prisma.ProduceUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutCategoryInput | Prisma.ProduceCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.ProduceCreateManyCategoryInputEnvelope;
    connect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
};
export type ProduceUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutCategoryInput, Prisma.ProduceUncheckedCreateWithoutCategoryInput> | Prisma.ProduceCreateWithoutCategoryInput[] | Prisma.ProduceUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutCategoryInput | Prisma.ProduceCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.ProduceCreateManyCategoryInputEnvelope;
    connect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
};
export type ProduceUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutCategoryInput, Prisma.ProduceUncheckedCreateWithoutCategoryInput> | Prisma.ProduceCreateWithoutCategoryInput[] | Prisma.ProduceUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutCategoryInput | Prisma.ProduceCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.ProduceUpsertWithWhereUniqueWithoutCategoryInput | Prisma.ProduceUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.ProduceCreateManyCategoryInputEnvelope;
    set?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    disconnect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    delete?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    connect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    update?: Prisma.ProduceUpdateWithWhereUniqueWithoutCategoryInput | Prisma.ProduceUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.ProduceUpdateManyWithWhereWithoutCategoryInput | Prisma.ProduceUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.ProduceScalarWhereInput | Prisma.ProduceScalarWhereInput[];
};
export type ProduceUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutCategoryInput, Prisma.ProduceUncheckedCreateWithoutCategoryInput> | Prisma.ProduceCreateWithoutCategoryInput[] | Prisma.ProduceUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutCategoryInput | Prisma.ProduceCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.ProduceUpsertWithWhereUniqueWithoutCategoryInput | Prisma.ProduceUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.ProduceCreateManyCategoryInputEnvelope;
    set?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    disconnect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    delete?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    connect?: Prisma.ProduceWhereUniqueInput | Prisma.ProduceWhereUniqueInput[];
    update?: Prisma.ProduceUpdateWithWhereUniqueWithoutCategoryInput | Prisma.ProduceUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.ProduceUpdateManyWithWhereWithoutCategoryInput | Prisma.ProduceUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.ProduceScalarWhereInput | Prisma.ProduceScalarWhereInput[];
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type ProduceCreateNestedOneWithoutOrderItemsInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutOrderItemsInput, Prisma.ProduceUncheckedCreateWithoutOrderItemsInput>;
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutOrderItemsInput;
    connect?: Prisma.ProduceWhereUniqueInput;
};
export type ProduceUpdateOneRequiredWithoutOrderItemsNestedInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutOrderItemsInput, Prisma.ProduceUncheckedCreateWithoutOrderItemsInput>;
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutOrderItemsInput;
    upsert?: Prisma.ProduceUpsertWithoutOrderItemsInput;
    connect?: Prisma.ProduceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProduceUpdateToOneWithWhereWithoutOrderItemsInput, Prisma.ProduceUpdateWithoutOrderItemsInput>, Prisma.ProduceUncheckedUpdateWithoutOrderItemsInput>;
};
export type ProduceCreateNestedOneWithoutMarketPricesInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutMarketPricesInput, Prisma.ProduceUncheckedCreateWithoutMarketPricesInput>;
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutMarketPricesInput;
    connect?: Prisma.ProduceWhereUniqueInput;
};
export type ProduceUpdateOneRequiredWithoutMarketPricesNestedInput = {
    create?: Prisma.XOR<Prisma.ProduceCreateWithoutMarketPricesInput, Prisma.ProduceUncheckedCreateWithoutMarketPricesInput>;
    connectOrCreate?: Prisma.ProduceCreateOrConnectWithoutMarketPricesInput;
    upsert?: Prisma.ProduceUpsertWithoutMarketPricesInput;
    connect?: Prisma.ProduceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProduceUpdateToOneWithWhereWithoutMarketPricesInput, Prisma.ProduceUpdateWithoutMarketPricesInput>, Prisma.ProduceUncheckedUpdateWithoutMarketPricesInput>;
};
export type ProduceCreateWithoutFarmerInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    category: Prisma.CategoryCreateNestedOneWithoutProducesInput;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutProduceInput;
    marketPrices?: Prisma.MarketPriceCreateNestedManyWithoutProduceInput;
};
export type ProduceUncheckedCreateWithoutFarmerInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    categoryId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutProduceInput;
    marketPrices?: Prisma.MarketPriceUncheckedCreateNestedManyWithoutProduceInput;
};
export type ProduceCreateOrConnectWithoutFarmerInput = {
    where: Prisma.ProduceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduceCreateWithoutFarmerInput, Prisma.ProduceUncheckedCreateWithoutFarmerInput>;
};
export type ProduceCreateManyFarmerInputEnvelope = {
    data: Prisma.ProduceCreateManyFarmerInput | Prisma.ProduceCreateManyFarmerInput[];
    skipDuplicates?: boolean;
};
export type ProduceUpsertWithWhereUniqueWithoutFarmerInput = {
    where: Prisma.ProduceWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProduceUpdateWithoutFarmerInput, Prisma.ProduceUncheckedUpdateWithoutFarmerInput>;
    create: Prisma.XOR<Prisma.ProduceCreateWithoutFarmerInput, Prisma.ProduceUncheckedCreateWithoutFarmerInput>;
};
export type ProduceUpdateWithWhereUniqueWithoutFarmerInput = {
    where: Prisma.ProduceWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProduceUpdateWithoutFarmerInput, Prisma.ProduceUncheckedUpdateWithoutFarmerInput>;
};
export type ProduceUpdateManyWithWhereWithoutFarmerInput = {
    where: Prisma.ProduceScalarWhereInput;
    data: Prisma.XOR<Prisma.ProduceUpdateManyMutationInput, Prisma.ProduceUncheckedUpdateManyWithoutFarmerInput>;
};
export type ProduceScalarWhereInput = {
    AND?: Prisma.ProduceScalarWhereInput | Prisma.ProduceScalarWhereInput[];
    OR?: Prisma.ProduceScalarWhereInput[];
    NOT?: Prisma.ProduceScalarWhereInput | Prisma.ProduceScalarWhereInput[];
    id?: Prisma.StringFilter<"Produce"> | string;
    name?: Prisma.StringFilter<"Produce"> | string;
    description?: Prisma.StringNullableFilter<"Produce"> | string | null;
    price?: Prisma.DecimalFilter<"Produce"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFilter<"Produce"> | number;
    unit?: Prisma.StringFilter<"Produce"> | string;
    location?: Prisma.StringFilter<"Produce"> | string;
    imageUrl?: Prisma.StringNullableFilter<"Produce"> | string | null;
    isAvailable?: Prisma.BoolFilter<"Produce"> | boolean;
    farmerId?: Prisma.StringFilter<"Produce"> | string;
    categoryId?: Prisma.StringFilter<"Produce"> | string;
    createdAt?: Prisma.DateTimeFilter<"Produce"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Produce"> | Date | string;
};
export type ProduceCreateWithoutCategoryInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    farmer: Prisma.UserCreateNestedOneWithoutProducesInput;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutProduceInput;
    marketPrices?: Prisma.MarketPriceCreateNestedManyWithoutProduceInput;
};
export type ProduceUncheckedCreateWithoutCategoryInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    farmerId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutProduceInput;
    marketPrices?: Prisma.MarketPriceUncheckedCreateNestedManyWithoutProduceInput;
};
export type ProduceCreateOrConnectWithoutCategoryInput = {
    where: Prisma.ProduceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduceCreateWithoutCategoryInput, Prisma.ProduceUncheckedCreateWithoutCategoryInput>;
};
export type ProduceCreateManyCategoryInputEnvelope = {
    data: Prisma.ProduceCreateManyCategoryInput | Prisma.ProduceCreateManyCategoryInput[];
    skipDuplicates?: boolean;
};
export type ProduceUpsertWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.ProduceWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProduceUpdateWithoutCategoryInput, Prisma.ProduceUncheckedUpdateWithoutCategoryInput>;
    create: Prisma.XOR<Prisma.ProduceCreateWithoutCategoryInput, Prisma.ProduceUncheckedCreateWithoutCategoryInput>;
};
export type ProduceUpdateWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.ProduceWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProduceUpdateWithoutCategoryInput, Prisma.ProduceUncheckedUpdateWithoutCategoryInput>;
};
export type ProduceUpdateManyWithWhereWithoutCategoryInput = {
    where: Prisma.ProduceScalarWhereInput;
    data: Prisma.XOR<Prisma.ProduceUpdateManyMutationInput, Prisma.ProduceUncheckedUpdateManyWithoutCategoryInput>;
};
export type ProduceCreateWithoutOrderItemsInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    farmer: Prisma.UserCreateNestedOneWithoutProducesInput;
    category: Prisma.CategoryCreateNestedOneWithoutProducesInput;
    marketPrices?: Prisma.MarketPriceCreateNestedManyWithoutProduceInput;
};
export type ProduceUncheckedCreateWithoutOrderItemsInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    farmerId: string;
    categoryId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    marketPrices?: Prisma.MarketPriceUncheckedCreateNestedManyWithoutProduceInput;
};
export type ProduceCreateOrConnectWithoutOrderItemsInput = {
    where: Prisma.ProduceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduceCreateWithoutOrderItemsInput, Prisma.ProduceUncheckedCreateWithoutOrderItemsInput>;
};
export type ProduceUpsertWithoutOrderItemsInput = {
    update: Prisma.XOR<Prisma.ProduceUpdateWithoutOrderItemsInput, Prisma.ProduceUncheckedUpdateWithoutOrderItemsInput>;
    create: Prisma.XOR<Prisma.ProduceCreateWithoutOrderItemsInput, Prisma.ProduceUncheckedCreateWithoutOrderItemsInput>;
    where?: Prisma.ProduceWhereInput;
};
export type ProduceUpdateToOneWithWhereWithoutOrderItemsInput = {
    where?: Prisma.ProduceWhereInput;
    data: Prisma.XOR<Prisma.ProduceUpdateWithoutOrderItemsInput, Prisma.ProduceUncheckedUpdateWithoutOrderItemsInput>;
};
export type ProduceUpdateWithoutOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    farmer?: Prisma.UserUpdateOneRequiredWithoutProducesNestedInput;
    category?: Prisma.CategoryUpdateOneRequiredWithoutProducesNestedInput;
    marketPrices?: Prisma.MarketPriceUpdateManyWithoutProduceNestedInput;
};
export type ProduceUncheckedUpdateWithoutOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    farmerId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    marketPrices?: Prisma.MarketPriceUncheckedUpdateManyWithoutProduceNestedInput;
};
export type ProduceCreateWithoutMarketPricesInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    farmer: Prisma.UserCreateNestedOneWithoutProducesInput;
    category: Prisma.CategoryCreateNestedOneWithoutProducesInput;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutProduceInput;
};
export type ProduceUncheckedCreateWithoutMarketPricesInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    farmerId: string;
    categoryId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutProduceInput;
};
export type ProduceCreateOrConnectWithoutMarketPricesInput = {
    where: Prisma.ProduceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduceCreateWithoutMarketPricesInput, Prisma.ProduceUncheckedCreateWithoutMarketPricesInput>;
};
export type ProduceUpsertWithoutMarketPricesInput = {
    update: Prisma.XOR<Prisma.ProduceUpdateWithoutMarketPricesInput, Prisma.ProduceUncheckedUpdateWithoutMarketPricesInput>;
    create: Prisma.XOR<Prisma.ProduceCreateWithoutMarketPricesInput, Prisma.ProduceUncheckedCreateWithoutMarketPricesInput>;
    where?: Prisma.ProduceWhereInput;
};
export type ProduceUpdateToOneWithWhereWithoutMarketPricesInput = {
    where?: Prisma.ProduceWhereInput;
    data: Prisma.XOR<Prisma.ProduceUpdateWithoutMarketPricesInput, Prisma.ProduceUncheckedUpdateWithoutMarketPricesInput>;
};
export type ProduceUpdateWithoutMarketPricesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    farmer?: Prisma.UserUpdateOneRequiredWithoutProducesNestedInput;
    category?: Prisma.CategoryUpdateOneRequiredWithoutProducesNestedInput;
    orderItems?: Prisma.OrderItemUpdateManyWithoutProduceNestedInput;
};
export type ProduceUncheckedUpdateWithoutMarketPricesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    farmerId?: Prisma.StringFieldUpdateOperationsInput | string;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutProduceNestedInput;
};
export type ProduceCreateManyFarmerInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    categoryId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProduceUpdateWithoutFarmerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    category?: Prisma.CategoryUpdateOneRequiredWithoutProducesNestedInput;
    orderItems?: Prisma.OrderItemUpdateManyWithoutProduceNestedInput;
    marketPrices?: Prisma.MarketPriceUpdateManyWithoutProduceNestedInput;
};
export type ProduceUncheckedUpdateWithoutFarmerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutProduceNestedInput;
    marketPrices?: Prisma.MarketPriceUncheckedUpdateManyWithoutProduceNestedInput;
};
export type ProduceUncheckedUpdateManyWithoutFarmerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProduceCreateManyCategoryInput = {
    id?: string;
    name: string;
    description?: string | null;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity: number;
    unit: string;
    location: string;
    imageUrl?: string | null;
    isAvailable?: boolean;
    farmerId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProduceUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    farmer?: Prisma.UserUpdateOneRequiredWithoutProducesNestedInput;
    orderItems?: Prisma.OrderItemUpdateManyWithoutProduceNestedInput;
    marketPrices?: Prisma.MarketPriceUpdateManyWithoutProduceNestedInput;
};
export type ProduceUncheckedUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    farmerId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutProduceNestedInput;
    marketPrices?: Prisma.MarketPriceUncheckedUpdateManyWithoutProduceNestedInput;
};
export type ProduceUncheckedUpdateManyWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    unit?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    imageUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isAvailable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    farmerId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProduceCountOutputType = {
    orderItems: number;
    marketPrices: number;
};
export type ProduceCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItems?: boolean | ProduceCountOutputTypeCountOrderItemsArgs;
    marketPrices?: boolean | ProduceCountOutputTypeCountMarketPricesArgs;
};
export type ProduceCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceCountOutputTypeSelect<ExtArgs> | null;
};
export type ProduceCountOutputTypeCountOrderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderItemWhereInput;
};
export type ProduceCountOutputTypeCountMarketPricesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MarketPriceWhereInput;
};
export type ProduceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    price?: boolean;
    quantity?: boolean;
    unit?: boolean;
    location?: boolean;
    imageUrl?: boolean;
    isAvailable?: boolean;
    farmerId?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    farmer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
    orderItems?: boolean | Prisma.Produce$orderItemsArgs<ExtArgs>;
    marketPrices?: boolean | Prisma.Produce$marketPricesArgs<ExtArgs>;
    _count?: boolean | Prisma.ProduceCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["produce"]>;
export type ProduceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    price?: boolean;
    quantity?: boolean;
    unit?: boolean;
    location?: boolean;
    imageUrl?: boolean;
    isAvailable?: boolean;
    farmerId?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    farmer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["produce"]>;
export type ProduceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    price?: boolean;
    quantity?: boolean;
    unit?: boolean;
    location?: boolean;
    imageUrl?: boolean;
    isAvailable?: boolean;
    farmerId?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    farmer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["produce"]>;
export type ProduceSelectScalar = {
    id?: boolean;
    name?: boolean;
    description?: boolean;
    price?: boolean;
    quantity?: boolean;
    unit?: boolean;
    location?: boolean;
    imageUrl?: boolean;
    isAvailable?: boolean;
    farmerId?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ProduceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "description" | "price" | "quantity" | "unit" | "location" | "imageUrl" | "isAvailable" | "farmerId" | "categoryId" | "createdAt" | "updatedAt", ExtArgs["result"]["produce"]>;
export type ProduceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    farmer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
    orderItems?: boolean | Prisma.Produce$orderItemsArgs<ExtArgs>;
    marketPrices?: boolean | Prisma.Produce$marketPricesArgs<ExtArgs>;
    _count?: boolean | Prisma.ProduceCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ProduceIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    farmer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
};
export type ProduceIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    farmer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
};
export type $ProducePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Produce";
    objects: {
        farmer: Prisma.$UserPayload<ExtArgs>;
        category: Prisma.$CategoryPayload<ExtArgs>;
        orderItems: Prisma.$OrderItemPayload<ExtArgs>[];
        marketPrices: Prisma.$MarketPricePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        description: string | null;
        price: runtime.Decimal;
        quantity: number;
        unit: string;
        location: string;
        imageUrl: string | null;
        isAvailable: boolean;
        farmerId: string;
        categoryId: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["produce"]>;
    composites: {};
};
export type ProduceGetPayload<S extends boolean | null | undefined | ProduceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProducePayload, S>;
export type ProduceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProduceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProduceCountAggregateInputType | true;
};
export interface ProduceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Produce'];
        meta: {
            name: 'Produce';
        };
    };
    findUnique<T extends ProduceFindUniqueArgs>(args: Prisma.SelectSubset<T, ProduceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProduceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProduceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProduceFindFirstArgs>(args?: Prisma.SelectSubset<T, ProduceFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProduceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProduceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProduceFindManyArgs>(args?: Prisma.SelectSubset<T, ProduceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProduceCreateArgs>(args: Prisma.SelectSubset<T, ProduceCreateArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProduceCreateManyArgs>(args?: Prisma.SelectSubset<T, ProduceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProduceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProduceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProduceDeleteArgs>(args: Prisma.SelectSubset<T, ProduceDeleteArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProduceUpdateArgs>(args: Prisma.SelectSubset<T, ProduceUpdateArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProduceDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProduceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProduceUpdateManyArgs>(args: Prisma.SelectSubset<T, ProduceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProduceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProduceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProduceUpsertArgs>(args: Prisma.SelectSubset<T, ProduceUpsertArgs<ExtArgs>>): Prisma.Prisma__ProduceClient<runtime.Types.Result.GetResult<Prisma.$ProducePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProduceCountArgs>(args?: Prisma.Subset<T, ProduceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProduceCountAggregateOutputType> : number>;
    aggregate<T extends ProduceAggregateArgs>(args: Prisma.Subset<T, ProduceAggregateArgs>): Prisma.PrismaPromise<GetProduceAggregateType<T>>;
    groupBy<T extends ProduceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProduceGroupByArgs['orderBy'];
    } : {
        orderBy?: ProduceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProduceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProduceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProduceFieldRefs;
}
export interface Prisma__ProduceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    farmer<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    category<T extends Prisma.CategoryDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CategoryDefaultArgs<ExtArgs>>): Prisma.Prisma__CategoryClient<runtime.Types.Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    orderItems<T extends Prisma.Produce$orderItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Produce$orderItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    marketPrices<T extends Prisma.Produce$marketPricesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Produce$marketPricesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MarketPricePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProduceFieldRefs {
    readonly id: Prisma.FieldRef<"Produce", 'String'>;
    readonly name: Prisma.FieldRef<"Produce", 'String'>;
    readonly description: Prisma.FieldRef<"Produce", 'String'>;
    readonly price: Prisma.FieldRef<"Produce", 'Decimal'>;
    readonly quantity: Prisma.FieldRef<"Produce", 'Int'>;
    readonly unit: Prisma.FieldRef<"Produce", 'String'>;
    readonly location: Prisma.FieldRef<"Produce", 'String'>;
    readonly imageUrl: Prisma.FieldRef<"Produce", 'String'>;
    readonly isAvailable: Prisma.FieldRef<"Produce", 'Boolean'>;
    readonly farmerId: Prisma.FieldRef<"Produce", 'String'>;
    readonly categoryId: Prisma.FieldRef<"Produce", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Produce", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Produce", 'DateTime'>;
}
export type ProduceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    where: Prisma.ProduceWhereUniqueInput;
};
export type ProduceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    where: Prisma.ProduceWhereUniqueInput;
};
export type ProduceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    where?: Prisma.ProduceWhereInput;
    orderBy?: Prisma.ProduceOrderByWithRelationInput | Prisma.ProduceOrderByWithRelationInput[];
    cursor?: Prisma.ProduceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProduceScalarFieldEnum | Prisma.ProduceScalarFieldEnum[];
};
export type ProduceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    where?: Prisma.ProduceWhereInput;
    orderBy?: Prisma.ProduceOrderByWithRelationInput | Prisma.ProduceOrderByWithRelationInput[];
    cursor?: Prisma.ProduceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProduceScalarFieldEnum | Prisma.ProduceScalarFieldEnum[];
};
export type ProduceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    where?: Prisma.ProduceWhereInput;
    orderBy?: Prisma.ProduceOrderByWithRelationInput | Prisma.ProduceOrderByWithRelationInput[];
    cursor?: Prisma.ProduceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProduceScalarFieldEnum | Prisma.ProduceScalarFieldEnum[];
};
export type ProduceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProduceCreateInput, Prisma.ProduceUncheckedCreateInput>;
};
export type ProduceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProduceCreateManyInput | Prisma.ProduceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProduceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    data: Prisma.ProduceCreateManyInput | Prisma.ProduceCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ProduceIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ProduceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProduceUpdateInput, Prisma.ProduceUncheckedUpdateInput>;
    where: Prisma.ProduceWhereUniqueInput;
};
export type ProduceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProduceUpdateManyMutationInput, Prisma.ProduceUncheckedUpdateManyInput>;
    where?: Prisma.ProduceWhereInput;
    limit?: number;
};
export type ProduceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProduceUpdateManyMutationInput, Prisma.ProduceUncheckedUpdateManyInput>;
    where?: Prisma.ProduceWhereInput;
    limit?: number;
    include?: Prisma.ProduceIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ProduceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    where: Prisma.ProduceWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduceCreateInput, Prisma.ProduceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProduceUpdateInput, Prisma.ProduceUncheckedUpdateInput>;
};
export type ProduceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
    where: Prisma.ProduceWhereUniqueInput;
};
export type ProduceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProduceWhereInput;
    limit?: number;
};
export type Produce$orderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemOmit<ExtArgs> | null;
    include?: Prisma.OrderItemInclude<ExtArgs> | null;
    where?: Prisma.OrderItemWhereInput;
    orderBy?: Prisma.OrderItemOrderByWithRelationInput | Prisma.OrderItemOrderByWithRelationInput[];
    cursor?: Prisma.OrderItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderItemScalarFieldEnum | Prisma.OrderItemScalarFieldEnum[];
};
export type Produce$marketPricesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ProduceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProduceSelect<ExtArgs> | null;
    omit?: Prisma.ProduceOmit<ExtArgs> | null;
    include?: Prisma.ProduceInclude<ExtArgs> | null;
};
export {};

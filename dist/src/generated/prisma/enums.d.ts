export declare const RoomType: {
    readonly NORMAL: "NORMAL";
    readonly OXYGEN: "OXYGEN";
    readonly ICU: "ICU";
};
export type RoomType = (typeof RoomType)[keyof typeof RoomType];
export declare const ResourceType: {
    readonly FLAT_BED: "FLAT_BED";
    readonly RECLINER_BED: "RECLINER_BED";
    readonly VENTILATOR: "VENTILATOR";
    readonly OXYGEN_CYLINDER: "OXYGEN_CYLINDER";
    readonly NORMAL_MASK: "NORMAL_MASK";
    readonly NON_REBREATHER_MASK: "NON_REBREATHER_MASK";
};
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType];
export declare const ReservationStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly DISCHARGED: "DISCHARGED";
};
export type ReservationStatus = (typeof ReservationStatus)[keyof typeof ReservationStatus];

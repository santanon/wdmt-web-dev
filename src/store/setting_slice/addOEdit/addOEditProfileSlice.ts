import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  IndividualProfile,
  SendProfile,
} from "interfaces/setting_type/profileType";
import {
  bfsNode,
  bfsParentNodeId,
  loopAbleIdsChildren,
  NavigationConfig,
  traverseAllAbleIds,
} from "shared/util/navigation";
import { RootState } from "store/store";

const initialState: SendProfile = {
  profile: {
    profile_id: 0,
    profile_name: "",
    featureJson: [],
    ableIds: [],
    checkedIds: [],
    specificFleetVisible: true,
    eta_code_id: null,
    eta_type: "",
  },
};

const addOEditProfileSlice = createSlice({
  name: "addOEditProfile",
  initialState,
  reducers: {
    setProfileEtaCodeId(state, action: PayloadAction<number>) {
      state.profile.eta_code_id = action.payload;
    },
    setProfileEtaType(state, action: PayloadAction<string>) {
      state.profile.eta_type = action.payload;
    },
    setAdminCustomerPreset(state) {
      state.profile.featureJson = initialState.profile.featureJson;
      state.profile.ableIds = [];
      state.profile.checkedIds = [];
    },
    setProfile(
      state,
      action: PayloadAction<IndividualProfile["response"]["profile"]>
    ) {
      state.profile = {
        ...state.profile,
        ...action.payload,
        featureJson: action.payload.featureJson
          ? action.payload.featureJson
          : [],
      };
    },
    setSpecificFleetVisible(state, action: PayloadAction<boolean>) {
      action.payload;
      state.profile.specificFleetVisible = !state.profile.specificFleetVisible;
    },
    setProfileId(state, action: PayloadAction<number>) {
      state.profile.profile_id = action.payload;
    },
    setProfileName(state, action: PayloadAction<string>) {
      state.profile.profile_name = action.payload;
    },
    setFeatureJson(state, action: PayloadAction<[string, NavigationConfig[]]>) {
      const feature = action.payload[0];
      const UserFeature = action.payload[1];

      if (feature.match("group")) {
        for (const node of UserFeature)
          if (node.id == feature) state.profile.featureJson.push(node);
      } else {
        const parentId = bfsParentNodeId(feature, UserFeature);
        const nodeFeatures = bfsNode(feature, UserFeature);

        if (parentId && nodeFeatures) {
          const dfsParentNode = (nodes: NavigationConfig[]) => {
            for (const node of nodes) {
              if (node.id == parentId) {
                return node.children.push(nodeFeatures);
              } else {
                dfsParentNode(node.children);
              }
            }
          };

          if (state.profile.featureJson)
            dfsParentNode(state.profile.featureJson);
        }
      }
    },
    removeFeatureJson(state, action: PayloadAction<string>) {
      const feature = action.payload;
      const featureJson = state.profile.featureJson;

      const dfsNode = (nodes: NavigationConfig[]) => {
        for (const i in nodes) {
          if (nodes[i].id == feature) {
            return nodes.splice(Number(i), 1);
          } else {
            dfsNode(nodes[i].children);
          }
        }
      };

      if (featureJson) dfsNode(featureJson);
    },
    fetchFeatureJson(state, action: PayloadAction<NavigationConfig[] | null>) {
      if (action.payload) state.profile.featureJson = action.payload;
    },
    setAbleIds(state, action: PayloadAction<[string, NavigationConfig[]]>) {
      const feature = action.payload[0];
      const UserFeature = action.payload[1];
      const currentBfsNode = bfsNode(feature, UserFeature);
      const ablesIds = currentBfsNode ? traverseAllAbleIds(currentBfsNode) : [];

      if (feature.match("group")) state.profile.ableIds.push(feature);
      state.profile.ableIds = [...state.profile.ableIds, ...ablesIds];
    },
    removeAbleIds(state, action: PayloadAction<[string, NavigationConfig[]]>) {
      const feature = action.payload[0];
      const UserFeature = action.payload[1];
      const node = bfsNode(feature, UserFeature);
      const disAbleIds = node ? traverseAllAbleIds(node) : [];
      if (feature.match("group"))
        state.profile.ableIds = state.profile.ableIds.filter(
          (id) => id !== feature
        );
      state.profile.ableIds = [
        ...state.profile.ableIds.filter((id) => !disAbleIds.includes(id)),
      ];
    },
    fetchAbleIds(
      state,
      action: PayloadAction<
        [NavigationConfig[] | null, NavigationConfig[], { [key: string]: true }]
      >
    ) {
      const childAccountFeature = action.payload[0];
      const parentAccountFeature = action.payload[1];
      const mapParentAccountFeature = action.payload[2];

      const bfsAllAbleIds = (nodes: NavigationConfig[]) => {
        let ableIds: string[] = [];
        let queue = [...nodes];

        while (queue.length) {
          const currentNode = queue.shift()!;
          if (mapParentAccountFeature[currentNode.id]) {
            const bfsParentNode = bfsNode(currentNode.id, parentAccountFeature);
            const loopParentAbleIdsChildren = bfsParentNode
              ? loopAbleIdsChildren(bfsParentNode)
              : [];
            ableIds = [...ableIds, ...(loopParentAbleIdsChildren ?? [])];
          }
          if (currentNode.children) queue = [...queue, ...currentNode.children];
        }

        return ableIds;
      };

      if (childAccountFeature)
        state.profile.ableIds = [...bfsAllAbleIds(childAccountFeature)];
    },
    setCheckedIds(state, action: PayloadAction<[string, NavigationConfig[]]>) {
      const feature = action.payload[0];
      const UserFeature = action.payload[1];
      const node = bfsNode(feature, UserFeature);
      const checkedIds = node ? traverseAllAbleIds(node) : [];
      state.profile.checkedIds = [
        ...state.profile.checkedIds,
        ...checkedIds,
        feature,
      ];
    },
    removeCheckedIds(
      state,
      action: PayloadAction<[string, NavigationConfig[]]>
    ) {
      const feature = action.payload[0];
      const UserFeature = action.payload[1];
      const node = bfsNode(feature, UserFeature);
      const unCheckedIds = node ? traverseAllAbleIds(node) : [];
      state.profile.checkedIds = state.profile.checkedIds.filter(
        (id) => id !== feature
      );
      state.profile.checkedIds = [
        ...state.profile.checkedIds.filter((id) => !unCheckedIds.includes(id)),
      ];
    },
    fetchCheckedIds(state, action: PayloadAction<NavigationConfig[] | null>) {
      const dfsAllCheckedIds = (
        nodes: NavigationConfig[],
        checkedIds: string[] = []
      ) => {
        for (const node of nodes) {
          checkedIds.push(node.id);
          if (node.children) {
            dfsAllCheckedIds(node.children, checkedIds);
          }
        }

        return checkedIds;
      };

      if (action.payload)
        state.profile.checkedIds = [...dfsAllCheckedIds(action.payload)];
    },
    setDefaultProfile() {
      return initialState;
    },
  },
});

export const {
  setProfileId,
  setProfileName,
  setDefaultProfile,
  setFeatureJson,
  removeFeatureJson,
  removeAbleIds,
  setAbleIds,
  removeCheckedIds,
  setCheckedIds,
  fetchAbleIds,
  fetchCheckedIds,
  fetchFeatureJson,
  setSpecificFleetVisible,
  setProfile,
  setAdminCustomerPreset,
  setProfileEtaCodeId,
  setProfileEtaType,
} = addOEditProfileSlice.actions;

export const addOEditProfileState = (state: RootState) => state.addOEditProfile;

export default addOEditProfileSlice.reducer;

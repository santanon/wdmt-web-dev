import {
  Checkbox,
  Collapse,
  SvgIcon,
  SvgIconProps,
  alpha,
  styled,
} from "@mui/material";
import { FleetTree } from "interfaces/setting_type/fleetType";
import { useState, useEffect, ChangeEvent } from "react";
import { TreeView } from "@mui/x-tree-view/TreeView";
import {
  TreeItem,
  TreeItemProps,
  treeItemClasses,
} from "@mui/x-tree-view/TreeItem";
import { TransitionProps } from "@mui/material/transitions";

import { useSpring, animated } from "@react-spring/web";
import React from "react";
import { useSelector } from "react-redux";
import { deleteState } from "store/setting_slice/deleteSlice";
import { addNewOAddExistState } from "store/setting_slice/addNewOAddExistSlice";
import { memoState } from "store/setting_slice/memoSlice";
import Input from "../Input/Input";
import { t } from "i18next";

interface Props {
  fleetData: FleetTree["response"]["fleets"];
  setSelectedFleets: React.Dispatch<
    React.SetStateAction<FleetHashMap | undefined>
  >;
}

export interface FleetHashMap {
  [fleetId: number]: {
    fleetId: number;
    fleetName: string;
    noOfVehicles: number;
  };
}

export default function Tree({ fleetData, setSelectedFleets }: Props) {
  const [selectedId, setSelectedID] = useState<FleetHashMap>();

  const deleted = useSelector(deleteState);
  const addNewOAddExist = useSelector(addNewOAddExistState);
  const memo = useSelector(memoState);

  useEffect(() => {
    setSelectedFleets(selectedId);
  }, [selectedId, setSelectedFleets]);

  const handleExpandClick = (e: React.MouseEvent<HTMLElement>) => {
    // prevent the click event from propagating to the checkbox
    e.stopPropagation();
  };

  const handleCheckCheckbox = (
    e: React.MouseEvent<HTMLSpanElement>,
    id: number
  ) => {
    e.stopPropagation();
    const checked = (e.currentTarget.childNodes[0] as HTMLInputElement).checked;

    const fleetIds = getIds(id);

    if (checked) setSelectedID((prev) => ({ ...prev, ...fleetIds }));
    else
      setSelectedID((prev) => {
        if (prev) {
          for (const i in fleetIds) {
            if (prev[i]) delete prev[i];
          }
          return { ...prev };
        }
        return;
      });
  };

  const bfsSearchNode = (
    tree: FleetTree["response"]["fleets"],
    targetId: number
  ) => {
    const queue = [...tree];

    while (queue.length > 0) {
      const currentNode = queue.shift();
      if (currentNode?.fleet_id == targetId) return currentNode;
      if (currentNode?.children)
        currentNode?.children.forEach((childNode) => queue.push(childNode));
    }
    return null;
  };


  //----------------- Change Check All Parent Fleet ----------------------------//
  // const traverseNode = (
  //   node: FleetTree["response"]["fleets"][0] | null,
  //   ids: FleetHashMap = {}
  // ) => {
  //   if (node) {
  //     ids[node.fleet_id] = {
  //       fleetId: node.fleet_id,
  //       fleetName: node.fleet_name,
  //       noOfVehicles: node.vehicle_count,
  //     };
  //     if (node.children) {
  //       node.children.forEach((node) => {
  //         traverseNode(node, ids);
  //       });
  //     }
  //   }
  //   return ids;
  // };

  // const getIds = (fleet_id: number) => {
  //   return traverseNode(bfsSearchNode(fleetData, fleet_id));
  // };
    const getIds = (fleet_id: number) => {
      const node = bfsSearchNode(fleetData, fleet_id);
      if (!node) return {};

      return {
        [node.fleet_id]: {
          fleetId: node.fleet_id,
          fleetName: node.fleet_name,
          noOfVehicles: node.vehicle_count,
        },
      };
    };

  //----------------- Change Check All Parent Fleet ----------------------------//

  const recursiveTree = (data: FleetTree["response"]["fleets"]) => {
    return (
      <>
        {data ? (
          data.map((data) => (
            <>
              <StyledTreeItem
                key={data.fleet_id}
                nodeId={data.fleet_id.toString()}
                label={
                  <>
                    <Checkbox
                      checked={
                        (selectedId && selectedId[data.fleet_id]) ||
                        ((memo.fleet_id.includes(Number(data.fleet_id)) ||
                          addNewOAddExist.fleetExist.includes(
                            Number(data.fleet_id)
                          )) &&
                          !deleted.fleetDelete.includes(Number(data.fleet_id)))
                          ? true
                          : false
                      }
                      tabIndex={-1}
                      disableRipple
                      onClick={(e) => handleCheckCheckbox(e, data.fleet_id)}
                    />
                    <span
                      className={`${
                        new RegExp(filter, "i").test(
                          data.fleet_name.toLowerCase()
                        ) && filter
                          ? "bg-yellow-200"
                          : ""
                      }`}
                    >
                      {data.fleet_name}
                    </span>
                    {` [ ${
                      data.vehicle_count +
                      `${
                        data.total_vehicle_count !== data.vehicle_count
                          ? " (" + data.total_vehicle_count + ")"
                          : ""
                      }`
                    } ]`}
                  </>
                }
                onClick={handleExpandClick}
              >
                {data.children && data.children.length
                  ? recursiveTree(data.children)
                  : null}
              </StyledTreeItem>
            </>
          ))
        ) : (
          <></>
        )}
      </>
    );
  };

  const [filter, setFilter] = useState<string>("");

  const handleSetFilter = (e: ChangeEvent<HTMLInputElement>) => {
    try {
      const value = e.currentTarget.value;
      new RegExp(value, "i");
      setFilter(value);
    } catch (err) {
      console.log(err);
    }
  };

  const expandedIds = (
    tree: FleetTree["response"]["fleets"],
    ids: string[] = []
  ) => {
    for (const node of tree) {
      if (node.children.length) ids.push(node.fleet_id.toString());
      expandedIds(node.children, ids);
    }

    return ids;
  };

  const checkIfRootMatch = (node: FleetTree["response"]["fleets"][0]) => {
    const regEx = new RegExp(filter, "i");
    let matched: boolean = false;

    const recur = (nod: FleetTree["response"]["fleets"][0]) => {
      if (regEx.test(nod.fleet_name.toLowerCase())) matched = true;
      for (const n of nod.children) {
        if (matched) break;
        recur(n);
      }
    };

    recur(node);

    return matched;
  };

  const filterFleet = (node: FleetTree["response"]["fleets"]) => {
    const matchRoot = [];

    for (const n of node) {
      const result = checkIfRootMatch(n);
      if (result) matchRoot.push(n);
    }

    return matchRoot;
  };

  return (
    <>
      <Input type="filter" label={t("fleetName")} onChange={handleSetFilter} />
      <TreeView
        aria-label="customized"
        defaultExpanded={expandedIds(fleetData)}
        defaultCollapseIcon={<MinusSquare />}
        defaultExpandIcon={<PlusSquare />}
        defaultEndIcon={<CloseSquare />}
        sx={{ overflowX: "hidden" }}
      >
        {recursiveTree(filterFleet(fleetData))}
      </TreeView>
    </>
  );
}

export function MinusSquare(props: SvgIconProps) {
  return (
    <SvgIcon fontSize="inherit" style={{ width: 14, height: 14 }} {...props}>
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 11.023h-11.826q-.375 0-.669.281t-.294.682v0q0 .401.294 .682t.669.281h11.826q.375 0 .669-.281t.294-.682v0q0-.401-.294-.682t-.669-.281z" />
    </SvgIcon>
  );
}

export function PlusSquare(props: SvgIconProps) {
  return (
    <SvgIcon fontSize="inherit" style={{ width: 14, height: 14 }} {...props}>
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 12.977h-4.923v4.896q0 .401-.281.682t-.682.281v0q-.375 0-.669-.281t-.294-.682v-4.896h-4.923q-.401 0-.682-.294t-.281-.669v0q0-.401.281-.682t.682-.281h4.923v-4.896q0-.401.294-.682t.669-.281v0q.401 0 .682.281t.281.682v4.896h4.923q.401 0 .682.281t.281.682v0q0 .375-.281.669t-.682.294z" />
    </SvgIcon>
  );
}

export function CloseSquare(props: SvgIconProps) {
  return (
    <SvgIcon
      className="close"
      fontSize="inherit"
      style={{ width: 14, height: 14 }}
      {...props}
    >
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M17.485 17.512q-.281.281-.682.281t-.696-.268l-4.12-4.147-4.12 4.147q-.294.268-.696.268t-.682-.281-.281-.682.294-.669l4.12-4.147-4.12-4.147q-.294-.268-.294-.669t.281-.682.682-.281.696 .268l4.12 4.147 4.12-4.147q.294-.268.696-.268t.682.281 .281.669-.294.682l-4.12 4.147 4.12 4.147q.294.268 .294.669t-.281.682zM22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0z" />
    </SvgIcon>
  );
}

function TransitionComponent(props: TransitionProps) {
  const style = useSpring({
    to: {
      opacity: props.in ? 1 : 0,
      transform: `translate3d(${props.in ? 0 : 20}px,0,0)`,
    },
  });

  return (
    <animated.div style={style}>
      <Collapse {...props} />
    </animated.div>
  );
}

const CustomTreeItem = React.forwardRef(
  (props: TreeItemProps, ref: React.Ref<HTMLLIElement>) => (
    <TreeItem {...props} TransitionComponent={TransitionComponent} ref={ref} />
  )
);

export const StyledTreeItem = styled(CustomTreeItem)(({ theme }) => ({
  [`& .${treeItemClasses.iconContainer}`]: {
    "& .close": {
      opacity: 0.3,
    },
  },
  [`& .${treeItemClasses.group}`]: {
    marginLeft: 15,
    paddingLeft: 18,
    borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`,
  },
}));

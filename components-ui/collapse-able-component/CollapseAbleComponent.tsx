import { IconButton } from "@primer/react";
import clsx from "clsx";
import {
   ChevronDownIcon,
   ChevronRightIcon,
   ChevronUpIcon,
} from "@primer/octicons-react";
import React, { useEffect, useState } from "react";
import AnimatedBox from "../box-animation";
interface ICollapseAbleComponentProps extends React.HTMLAttributes<HTMLDivElement> {
   caption: string | React.ReactNode;
   icon?: React.ReactNode;
   isExpanded?: boolean;
   isExpandBtnDislayEnd?: boolean;
   /** class cho dòng tiêu đề (thay cho headerSx cũ) */
   headerClassName?: string;
   isExpandOnHeaderClick?: boolean;
   /** gọi khi người dùng thu/mở (để component cha đồng bộ state của mình) */
   onExpandedChange?: (isExpanded: boolean) => void;
}
const CollapseAbleComponent = (props: ICollapseAbleComponentProps) => {
   const [isExpanded, setIsExpanded] = useState(props.isExpanded);
   useEffect(() => {
      setIsExpanded(props.isExpanded);
   }, [props.isExpanded]);
   const { caption, icon, isExpanded: _isExpanded, isExpandBtnDislayEnd, headerClassName, isExpandOnHeaderClick, onExpandedChange, ...divProps } = props;
   const toggle = () => {
      setIsExpanded(!isExpanded);
      onExpandedChange?.(!isExpanded);
   };
   // IconButton nằm trong header: chặn nổi bọt để không bị đảo trạng thái 2 lần khi isExpandOnHeaderClick
   const handleIconClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      toggle();
   };
   return (
      <div {...divProps}>
         <div
            className="d-grid gap-2"
         >
            <div
               className={clsx("d-flex items-center gap-1", isExpandOnHeaderClick && "cursor-pointer", headerClassName)}
               onClick={isExpandOnHeaderClick ? toggle : undefined}
            >
               {props.icon && <>{props.icon}</>}
               {props.isExpandBtnDislayEnd !== true && (
                  <div>
                     <IconButton
                        icon={isExpanded ? ChevronUpIcon : ChevronDownIcon}
                        aria-label={isExpanded ? "Thu gọn" : "Mở rộng"}
                        variant="invisible"
                        onClick={handleIconClick}
                     />
                  </div>
               )}
               <div className="flex-1">{props.caption}</div>
               {props.isExpandBtnDislayEnd === true && (
                  <div>
                     <IconButton
                        icon={isExpanded ? ChevronDownIcon : ChevronRightIcon}
                        aria-label={isExpanded ? "Thu gọn" : "Mở rộng"}
                        variant="invisible"
                        onClick={handleIconClick}
                     />
                  </div>
               )}
            </div>
            {isExpanded && (
               <AnimatedBox variant="slideDown">{props.children}</AnimatedBox>
            )}
         </div>
      </div>
   );
};

export default CollapseAbleComponent;

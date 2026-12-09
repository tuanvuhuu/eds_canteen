import { KeyIcon, SignOutIcon } from "@primer/octicons-react";
import { ActionList, ActionMenu, IconButton, Text } from '@primer/react';
import { useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import LanguageSelection from "../../components-data/language-selection/LanguageSelection";
import { useCommonContext } from "../../contexts/common";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { localizedResourceMap } from "../../localizedResourceMap";
import { rootActions } from "../../state/actions/rootActions";
import { RootState } from '../../state/reducers/rootReducer';
import UserAvatar from "../user-avatar";
import { IBaseComponentProps } from '../utils/types/IBaseComponentProps';
import styles from './user-panel.module.css';

interface IUserPanelProps extends IBaseComponentProps {

}
const UserPanel = (props: IUserPanelProps) => {
    const { user } = useSelector((x: RootState) => x.auth)
    const navigate = useNavigate();
    const { translate } = useCommonContext();
    const dispatch = useAppDispatch();
    const handleLogout = () => {
        dispatch(rootActions.auth.LOGOUT_START({
            access_token: "",
            refresh_token: ""
        }));
        // navigate("../../signout-oidc")

    }
    const UserIcon = () => {
        return (
            <div
                className={styles.userIcon_box}
            >
                <UserAvatar
                    fullName={user?.full_name ?? ""}
                    size="medium"
                />
            </div>
        );
    }
    return (
        <ActionMenu>
            <ActionMenu.Anchor>
                <IconButton icon={UserIcon} aria-label="" variant="invisible" />
            </ActionMenu.Anchor>

            <ActionMenu.Overlay width="auto">

                <ActionList>

                    <ActionList.Item>
                        <div className="d-flex">
                            <div>
                                <UserAvatar fullName={user?.full_name ?? ""}
                                    size="large" />
                            </div>
                            <div className="flex-1 pl-2">
                                <Text className="fw-bold">{user?.full_name}</Text>
                                <br />
                                <Text>{user?.username}</Text>
                            </div>
                        </div>
                    </ActionList.Item>
                    <ActionList.Divider />
                    <ActionList.Item style={{
                        // pointerEvents: "none"
                    }}
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                    >
                        {translate(localizedResourceMap.BASE.LANGUGAE)}
                        <ActionList.TrailingVisual>
                            <div className={styles.userPanel_box3}>
                                <LanguageSelection />
                            </div>
                        </ActionList.TrailingVisual>
                    </ActionList.Item>
                    <ActionList.Divider />
                    <ActionList.Item
                        onSelect={() => {
                            navigate(`../../../change-password`);
                        }}
                    >
                        <ActionList.LeadingVisual>
                            <KeyIcon />
                        </ActionList.LeadingVisual>
                        Đổi mật khẩu
                    </ActionList.Item>
                    <ActionList.Divider />
                    <ActionList.Item variant="danger" onClick={handleLogout}>
                        <ActionList.LeadingVisual>
                            <SignOutIcon />
                        </ActionList.LeadingVisual>
                        {translate(localizedResourceMap.BASE.LOG_OUT)}
                    </ActionList.Item>
                </ActionList>
            </ActionMenu.Overlay>
        </ActionMenu>


    );
};

export default UserPanel;
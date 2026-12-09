import { ComboboxDonViCoSo } from "@/components-data";
import { useLayoutState } from "@/hooks/useLayoutState";
import {
  ChevronDownIcon,
  HomeIcon
} from "@primer/octicons-react";
import { FormControl } from '@primer/react';
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { rootActions } from "../../state/actions/rootActions";
import Text from "../text";
import styles from './setting-content.module.css';
const sampleImgs = [
  { url: "../../../images/outlook-1.webp" },
  { url: "../../../images/outlook-2.webp" },
  { url: "../../../images/outlook-3.webp" },
  { url: "../../../images/outlook-4.webp" },
  { url: "../../../images/outlook-5.webp" },
  { url: "../../../images/outlook-6.webp" },
  { url: "../../../images/outlook-7.webp" },
  { url: "../../../images/outlook-8.webp" },
  { url: "../../../images/outlook-9.webp" },
  { url: "../../../images/outlook-10.webp" },
];
const colors = ["#0969da", "#E75632", "#D32D4A", "#4FA479", "#8C1AF0"];
const SettingCotent = () => {
  const { backgroundImUrl, mainColor } = useAppSelector((x) => x.common.layout);
  const { dm_dvcs_id } = useLayoutState();
  const dispatch = useAppDispatch();
  return (
    <div
      className="d-grid gap-3"
    >
      {/*<Box
        sx={{
          backgroundColor: "#f6f8fa",
          borderRadius: 2,
        }}
      >
        <NavList>
          <NavList.Item>
            <NavList.LeadingVisual>
              <Octicon icon={PersonIcon}></Octicon>
            </NavList.LeadingVisual>
            Tài khoản
          </NavList.Item>
          <NavList.Item>
            <NavList.LeadingVisual>
              <Octicon icon={SunIcon}></Octicon>
            </NavList.LeadingVisual>
            Giao diện
          </NavList.Item>
          <NavList.Item>
            <NavList.LeadingVisual>
              <Octicon icon={BellIcon}></Octicon>
            </NavList.LeadingVisual>
            Thông báo
          </NavList.Item>
          <NavList.Item>
            <NavList.LeadingVisual>
              <Octicon icon={VerifiedIcon}></Octicon>
            </NavList.LeadingVisual>
            Gói dịch vụ
          </NavList.Item>
        </NavList>
      </Box>*/}
      <div>
        <div className="d-grid gap-2">
          <Text
            text="Thông tin"
            className={"fs-3 fw-bolder"}
          />
          <div
            className="d-grid gap-3"
          >
            <FormControl>
              <FormControl.Label>Đơn vị cơ sở đang làm việc</FormControl.Label>
              <div
                className="d-flex gap-2"
              >
                <ComboboxDonViCoSo
                  value={dm_dvcs_id}
                  trailingAction={ChevronDownIcon}
                  variant="invisible"
                  onValueChanged={(id) => {
                    dispatch(rootActions.common.layout.CHANGE_DVCS(id));
                  }}
                  placeHolder="Chọn đơn vị cơ sở"
                  leadingVisual={HomeIcon}
                  className={styles.pillCombobox}
                />
              </div>
            </FormControl>
          </div>
        </div>
        <div className="d-grid gap-2 mt-3">
          <Text
            text="Giao diện"
            className={"fs-3 fw-bolder"}
          />
          <div
            className="d-grid gap-3"
          >
            <FormControl>
              <FormControl.Label>Hình nền</FormControl.Label>
              {/* <FormControl.Caption>Hình ảnh hiển thị ở nền của ứng dụng</FormControl.Caption> */}
              <div
                className="d-flex gap-2"
              >
                {sampleImgs.map((img) => {
                  return (
                    <div style={{
                      backgroundImage: (`url("${img.url}")`), boxShadow: img.url === backgroundImUrl
                        ? "0 0 0 3px color-mix(in srgb, var(--app-accent-emphasis) 30.2%, transparent)"
                        : undefined
                    }}
                      key={img.url}
                      className={styles.imgItem}
                      onClick={() => {
                        dispatch(
                          rootActions.common.layout.CHANGE_BACKGROUND_IMG_URL(
                            img.url,
                          ),
                        );
                      }}
                    >
                      &nbsp;
                    </div>
                  );
                })}
              </div>
            </FormControl>
            <FormControl>
              <FormControl.Label>Màu sắc</FormControl.Label>
              <div
                className="d-flex gap-2"
              >
                {colors.map((color) => {
                  return (
                    <div style={{
                      backgroundColor: color, boxShadow: mainColor === color
                        ? "0 0 0 3px color-mix(in srgb, var(--app-accent-emphasis) 30.2%, transparent)"
                        : undefined
                    }}
                      key={color}
                      className={styles.colorItem}
                      onClick={() => {
                        dispatch(
                          rootActions.common.layout.CHANGE_MAIN_COLOR(color),
                        );
                      }}
                    >
                      &nbsp;
                    </div>
                  );
                })}
              </div>
            </FormControl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingCotent;

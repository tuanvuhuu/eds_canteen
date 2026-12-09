import { useDispatch } from 'react-redux';
import { useCommonContext } from '../../contexts/common';

import Upload from '../../components-data/upload/Upload';
import { IUploadResult } from '../../model/respone/common/IUploadResult';
import styles from './CoverImageUpload.module.css';
import clsx from 'clsx';
interface ICoverImageUploadProps {
	className?: string;
	value: string;
	onValueChanged: (data?: IUploadResult) => void;
	accept?: any;
	subFolder?: string;
}

const CoverImageUpload = (props: ICoverImageUploadProps) => {
	const { value, onValueChanged, accept, subFolder } = props;
	const dispatch = useDispatch();
	const { translate } = useCommonContext();

	return (
		<div className={props.className}>
			{value ? (
				<div className={clsx(styles.img_container, styles.coverImageUpload_imgContainer)}
				>
					<img src={value} alt='cover' />
					<button type='button' className={styles.remove} onClick={() => onValueChanged(undefined)} title={translate('Base.Label.Delete')}>
						<em className='fas fa-times'></em>
					</button>
				</div>
			) : (
				<Upload
					onUploadSuccess={(data) => {
						props.onValueChanged(data)
					}}
					accept={accept}
					subFolder={subFolder}
				/>
			)}
		</div>
	);
};

export default CoverImageUpload;

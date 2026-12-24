import { Link, useLocation } from 'react-router-dom';
import './help-icon.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleQuestion, faGear } from '@fortawesome/free-solid-svg-icons';

function HelpIcon(props) {
    const location = useLocation();
    const config = location.pathname.match(/\/crystal-search\/help$/i) ? {
        destination: '/crystal-search/settings',
        icon: faGear
    } : {
        destination: '/crystal-search/help',
        icon: faCircleQuestion
    };
    return (
        <Link to={config.destination} className="action-icon">
            <FontAwesomeIcon icon={config.icon} />
		</Link>
	);
}

export default HelpIcon;

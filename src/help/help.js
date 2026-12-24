import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import './help.css';
import '../App.css';
import TEXT_MAP from './translation-map.js';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLink } from '@fortawesome/free-solid-svg-icons';

class Help extends Component {
    constructor() {
        super();
        const languageUsed = (window.localStorage && window.localStorage.getItem("language-used")) || 'en';
        const textUsed = TEXT_MAP[languageUsed];
        this.state = {
            text: {
                heading: textUsed.heading,
                sections: {
                    usageTips: {
                        subheading: textUsed.sections.usageTips.subheading,
                        content: textUsed.sections.usageTips.content
                    },
                    resources: {
                        subheading: textUsed.sections.resources.subheading,
                        content: textUsed.sections.resources.content
                    }
                }
            }
        }
    }

    render() {
        const lastContentIndex = this.state.text.sections.usageTips.content.length - 1;
        return (
            <main id="help">
                <section className="main-wrapper">
                    <h2>{this.state.text.heading}</h2>
                    <h3 dangerouslySetInnerHTML={{__html: '&emsp;' + this.state.text.sections.usageTips.subheading}}></h3>
                    <ul>
                    {
                        this.state.text.sections.usageTips.content.map(content => {
                            return (
                                content.id === lastContentIndex ?
                                <li key={'c' + content.id}>
                                    <span dangerouslySetInnerHTML={{__html: content.text}}></span>
                                    <Link to="/crystal-search/settings">
                                        <FontAwesomeIcon icon={faLink} className="ML4" />
                                    </Link>
                                </li> :
                                <li key={'c' + content.id}>
                                    <span dangerouslySetInnerHTML={{__html: content.text}}></span>
                                </li>
                            );
                        })
                    }
                    </ul>
                    <hr />
                    <h3 dangerouslySetInnerHTML={{__html: '&emsp;' + this.state.text.sections.resources.subheading}}></h3>
                    <ul>
                    {
                        this.state.text.sections.resources.content.map(content => {
                            return (
                                <li key={'c' + content.id} dangerouslySetInnerHTML={{__html: content.text}}></li>
                            );
                        })
                    }
                    </ul>
                </section>
            </main>
        );
    }
}

export default Help;

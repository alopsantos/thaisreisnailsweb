import React from 'react';
import { FaFacebook, FaCalendarAlt, FaMapMarkerAlt, FaInstagram } from "react-icons/fa";

import { Container, Content, Footer } from './styles';
import Avatar from '../../assets/avatarimage.jpg';

const Dashboard: React.FC = () => (
  <Container>
    <Content>
      <div>
        <img src={Avatar} alt="Thais Reis Nails - Espaço" />
        <span>@thaisr.espaconails</span>
      </div>

        <ul>
          <li>
            <FaInstagram size={24} />
            <a href="https://www.instagram.com/thaisreis.nails/" target="_blank" title="Veja também meu perfil">
              @thaisreis.nails
            </a>
          </li>
          <li>
            <FaCalendarAlt size={24} />
            <a href="http://bit.ly/WAgendar" target="_blank" title="Link para agendamento atraves do whatsapp">
              Agendamentos
            </a>
          </li>
          <li>
            <FaFacebook size={24} />
            <a href="https://www.facebook.com/thaisr.espaconails" target="_blank" title="Siga também no facebook">
              Facebook
            </a>
          </li>
          <li>
            <FaMapMarkerAlt size={24} />
            <a href="https://maps.app.goo.gl/4UKB2Fu8YSdR2Ciz6" target="_blank" title="Localização do meu espaço.">
              Localização
            </a>
          </li>
        </ul>
      <Footer>
        <span>By: Anderson Lopes</span>
      </Footer>
    </Content>
  </Container>
);

export default Dashboard;
